# Home commands: rumah/play/rest/furnish/nest/breed/workbench/mix  (v1.12: template baku)
from engine import *
from gamedata import *

def _mins(ts):
    return max(1, int((ts - now()) / 60))

def cmd_rumah(st, args, tg):
    if args and args[0] == "upgrade":
        h = st["house"]
        if h["lv"] >= 5:
            return [reply(rej("Rumah sudah Lv5 (maks)", tips="💡 Tips: lihat rumahmu dengan <b>rumah</b>."))]
        if h.get("upgrading"):
            return [reply(rej("Upgrade sedang berjalan", ["⏱️ Sisa: %d menit" % _mins(h["done_ts"])],
                              "💡 Tips: lihat rumahmu dengan <b>rumah</b>."))]
        price, dur, mats = HOUSE_UP[h["lv"] + 1]
        if st["gold"] < price:
            return [reply(rej("Gold kurang", money_rows(price, st["gold"]),
                              "💡 Tips: ambil hadiah dengan <b>daily</b>, atau cari gold lewat <b>explore &lt;lokasi&gt;</b>."))]
        for m, n in mats.items():
            if st["bag"].get(m, 0) < n:
                return [reply(rej("Bahan kurang", ["📦 Butuh: %d %s" % (n, item_label(m))],
                                  "💡 Tips: cari bahan lewat <b>explore &lt;lokasi&gt;</b>, cek dengan <b>bag 4</b>."))]
        level = h["lv"] + 1
        pending = confirm_action(
            st, ["rumah", "upgrade"], [level, price, dur, mats], "Rumah", "🏠",
            "upgrade Rumah ke Lv%d" % level, _build_cost_rows(price, dur, mats, cost_label="Biaya"),
        )
        if pending is not None:
            return pending
        add_gold(st, -price)
        for m, n in mats.items():
            bag_take(st, m, n)
        h["upgrading"] = level
        h["done_ts"] = now() + dur
        return [reply(frame("Rumah", blk("🔨", "Upgrade dimulai", ["⬆️ Naik ke Lv%d" % h["upgrading"], "⏱️ Selesai dalam: %d menit" % int(dur / 60)]),
                            "💡 Tips: lihat kemajuannya dengan <b>rumah</b>.", icon="🏠"))]
    if args:
        w = wisp_of(st, args[0])
        if not w:
            return [reply(rej("Wisp #%s tidak ada" % args[0], tips="💡 Tips: lihat daftar Wisp dengan <b>wisp</b>."))]
        if st["team"][0] != w["id"]:
            return [reply(rej("Wisp %s bukan Wisp aktif" % args[0],
                              tips="💡 Tips: jadikan aktif dulu dengan <b>team 1 %s</b>." % args[0]))]
    h = st["house"]
    w = active_wisp(st)
    furn = h.get("furniture", [])
    r1 = []
    if w:
        r1.append("🐾 Wisp aktif: %s #%d" % (wisp_name(w), w["id"]))
    r1.append(("🪑 Perabot: %d/4" % len(furn), [game_item(f) for f in furn] if furn else ["Belum ada perabot."]))
    out = [blk("🏠", "Rumah Lv%d" % h["lv"], r1)]
    eff = {2: "💤 Istirahat pulih HP lebih cepat", 3: "💗 Mood turun lebih lambat",
           4: "💞 Affection +10% dari Play", 5: "🌙 Pulih HP saat offline"}
    aktif = [eff[l] for l in sorted(eff) if h["lv"] >= l]
    if aktif:
        out.append(blk("✨", "Efek aktif", aktif))
    if h.get("upgrading"):
        out.append(blk("🔨", "Upgrade berjalan", ["⬆️ Naik ke Lv%d" % h["upgrading"], "⏱️ Sisa: %d menit" % _mins(h["done_ts"])]))
    elif h["lv"] < 5:
        price, dur, mats = HOUSE_UP[h["lv"] + 1]
        rows = ["💰 Harga: %d G" % price, "⏱️ Waktu: %d menit" % int(dur / 60)]
        if mats:
            rows.append(("📦 Bahan:", matlines(mats)))
        out.append(blk("⬆️", "Upgrade Lv%d" % (h["lv"] + 1), rows))
    else:
        out.append(blk("🏆", "Rumah sudah Lv5 (maks)"))
    return [reply(frame("Rumah", blocks(*out),
                        "💡 Tips: naikkan level dengan <b>rumah upgrade</b>.",
                        icon="🏠"))]

def cmd_play(st, args, tg):
    w = active_wisp(st)
    if not w:
        return [reply(rej("Tidak ada Wisp aktif", tips="💡 Tips: pilih Wisp dengan <b>team 1 &lt;id&gt;</b>."))]
    cd_s = PLAY_CD.get(st["house"]["lv"], 300)
    wait = st.get("play_ts", 0) + cd_s - now()
    if wait > 0:
        return [reply(frame("Play", blk("😴", "Wisp masih capek", [("⏳ Main lagi dalam:", ["⏱️ %d menit" % max(1, int(wait / 60))])]),
                            "💡 Tips: istirahatkan Wisp dengan <b>rest</b> biar HP pulih.", icon="🎾"))]
    st["play_ts"] = now()
    aff = 5
    if "toybox" in st["house"]["furniture"]:
        aff = int(aff * 1.15)
    before_aff, before_mood = w["aff"], w["mood"]
    gain_aff(st, w, aff)
    w["mood"] = min(100, w["mood"] + 5)
    body = blk("🎾", "<b>Kamu bermain dengan</b> %s" % wisp_name(w), [
        ("✨ <b>Hasil</b>", ["💞 Affection +%d" % (w["aff"] - before_aff), "😊 Mood +%d" % (w["mood"] - before_mood)]),
        "⏳ Bisa main lagi dalam %d menit" % (cd_s // 60)], styled_title=True)
    return [reply(frame("Play", body, icon="🎾"))]

def cmd_rest(st, args, tg):
    w = active_wisp(st)
    if not w:
        return [reply(rej("Tidak ada Wisp aktif", tips="💡 Tips: pilih Wisp dengan <b>team 1 &lt;id&gt;</b>."))]
    if w.get("resting"):
        w["resting"] = False
        body = blk("☀️", "%s bangun" % wisp_name(w), ["✅ Siap beraktivitas"], styled_title=True)
        return [reply(frame("Rest", body, icon="💤"))]
    w["resting"] = True
    w["rest_ts"] = now()
    body = blk("😴", "%s beristirahat" % wisp_name(w), ["❤️ HP pulih selama istirahat"], styled_title=True)
    return [reply(frame("Rest", body, "💡 Tips: bangunkan Wisp dengan <b>rest</b>.", icon="💤"))]

def cmd_furnish(st, args, tg):
    return [reply(frame("Rumah", blk("🪑", "Perabot dipasang otomatis", ["🛒 Beli di 🔨 <b>Forge</b>", "📦 Maksimal 4 slot, satu per jenis"]),
                        "💡 Tips: perabot dipasang otomatis saat dibeli di <b>forge</b>, satu per jenis, 4 slot.", icon="🏠"))]

def _build_cost_rows(price, dur, mats, *, cost_label="Harga"):
    return ["💰 %s: %d G" % (cost_label, price), "⏱️ Waktu: %d menit" % int(dur / 60), ("📦 Bahan:", matlines(mats))]

def _nest_work_rejection(n):
    if n.get("upgrading"):
        return rej("Pembangunan Nest sedang berjalan", ["⏱️ Sisa: %d menit" % _mins(n["done_ts"])],
                   "💡 Tips: lihat Nest dengan <b>nest</b>.")
    return None


def cmd_nest(st, args, tg):
    n = st["nest"]
    if args and args[0] == "build":
        return nest_build(st, 1)
    if args and args[0] == "upgrade":
        busy = _nest_work_rejection(n)
        if busy:
            return [reply(busy)]
        if n["lv"] <= 0:
            return [reply(rej("Nest belum dibangun", tips="💡 Tips: bangun dengan <b>nest build</b>."))]
        if n["lv"] >= 3:
            return [reply(rej("Nest sudah Lv3 (maks)", tips="💡 Tips: lihat Nest dengan <b>nest</b>."))]
        return nest_build(st, n["lv"] + 1)
    if n["lv"] <= 0 and not n.get("upgrading"):
        price, dur, mats = NEST_BUILD[1]
        return [reply(frame("Nest", blk("🥚", "Nest belum dibangun", _build_cost_rows(price, dur, mats)),
                            "💡 Tips: bangun dengan <b>nest build</b>.", icon="🥚"))]
    if n.get("upgrading"):
        work = "Pembangunan" if n["lv"] <= 0 else "Upgrade"
        sl = "Belum bisa dipakai. %s Nest selesai dalam %d menit." % (work, _mins(n["done_ts"]))
    elif n.get("breed"):
        if now() >= n["breed"]["hatch_ts"] and wisp_capacity_full(st):
            sl = "🥚 Link Egg siap menetas. Kosongkan satu tempat Wisp dulu."
        else:
            sl = "🥚 Link Egg sedang dierami, menetas dalam %d menit" % _mins(n["breed"]["hatch_ts"])
    else:
        cd = n.get("cooldown_ts", 0) - now()
        sl = ("⏳ Cooldown %d menit" % max(1, int(cd / 60))) if cd > 0 else "🐣 Kosong, siap breed"
    out = [blk("🥚", "Nest Lv%d" % n["lv"], [("🐣 Slot breed:", [sl])])]
    if n.get("upgrading"):
        out.append(blk("🔨", "Upgrade berjalan", ["⬆️ Naik ke Lv%d" % n["upgrading"], "⏱️ Sisa: %d menit" % _mins(n["done_ts"])]))
    elif n["lv"] < 3:
        price, dur, mats = NEST_BUILD[n["lv"] + 1]
        out.append(blk("⬆️", "Upgrade Lv%d" % (n["lv"] + 1), _build_cost_rows(price, dur, mats)))
    else:
        out.append(blk("🏆", "Nest sudah Lv3 (maks)"))
    return [reply(frame("Nest", blocks(*out),
                        "💡 Tips: kawinkan Wisp dengan <b>breed &lt;id1&gt; &lt;id2&gt;</b> (di luar tim, min Lv5, mood di atas 40, 200 G).", icon="🥚"))]

def nest_build(st, lvl):
    n = st["nest"]
    busy = _nest_work_rejection(n)
    if busy:
        return [reply(busy)]
    if lvl == 1 and n["lv"] > 0:
        tip = "💡 Tips: naikkan level dengan <b>nest upgrade</b>." if n["lv"] < 3 else "💡 Tips: lihat Nest dengan <b>nest</b>."
        return [reply(rej("Nest sudah dibangun", tips=tip))]
    if lvl not in NEST_BUILD or lvl != n["lv"] + 1:
        return [reply(rej("Level Nest tidak valid", tips="💡 Tips: lihat Nest dengan <b>nest</b>."))]
    if egg := n.get("breed"):
        return [reply(rej("Nest sedang dipakai untuk breeding", ["⏱️ Menetas dalam: %d menit" % _mins(egg["hatch_ts"])],
                          "💡 Tips: tunggu Link Egg menetas sebelum meng-upgrade Nest."))]
    price, dur, mats = NEST_BUILD[lvl]
    if st["gold"] < price:
        return [reply(rej("Gold kurang", money_rows(price, st["gold"]),
                          "💡 Tips: ambil hadiah dengan <b>daily</b>, atau cari gold lewat <b>explore &lt;lokasi&gt;</b>."))]
    for m, x in mats.items():
        if st["bag"].get(m, 0) < x:
            return [reply(rej("Bahan kurang", ["📦 Butuh: %d %s" % (x, item_label(m))],
                              "💡 Tips: cari bahan lewat <b>explore &lt;lokasi&gt;</b>, cek dengan <b>bag 4</b>."))]
    verb = "build" if lvl == 1 else "upgrade"
    action_label = "pembangunan Nest Lv1" if lvl == 1 else "upgrade Nest ke Lv%d" % lvl
    pending = confirm_action(
        st, ["nest", verb], [lvl, price, dur, mats], "Nest", "🥚",
        action_label, _build_cost_rows(price, dur, mats, cost_label="Biaya"),
    )
    if pending is not None:
        return pending
    add_gold(st, -price)
    for m, x in mats.items():
        bag_take(st, m, x)
    n["upgrading"] = lvl
    n["done_ts"] = now() + dur
    return [reply(frame("Nest", blk("🔨", "Pembangunan Nest dimulai" if n["lv"] <= 0 else "Upgrade Nest dimulai", ["🥚 Nest Lv%d" % lvl, "⏱️ Selesai dalam %d menit" % int(dur / 60)]),
                        "💡 Tips: lihat kemajuannya dengan <b>nest</b>.", icon="🥚"))]

def cmd_breed(st, args, tg):
    if wisp_capacity_full(st):
        return [reply(wisp_capacity_rejection(st))]
    n = st["nest"]
    tn = "💡 Tips: lihat Nest dengan <b>nest</b>."
    busy = _nest_work_rejection(n)
    if busy:
        return [reply(busy)]
    if n["lv"] <= 0:
        return [reply(rej("Nest belum siap", tips="💡 Tips: bangun dengan <b>nest build</b>."))]
    if n.get("breed"):
        return [reply(rej("Masih ada Link Egg yang dierami", tips=tn))]
    cd = n.get("cooldown_ts", 0) - now()
    if cd > 0:
        return [reply(rej("Nest cooldown", ["⏳ Sisa: %d menit" % max(1, int(cd / 60))], tn))]
    if len(args) < 2:
        return [reply(rej("Format: breed <id1> <id2>", tips="💡 Tips: contoh <b>breed 3 7</b>."))]
    a = wisp_of(st, args[0]); b = wisp_of(st, args[1])
    if not a or not b or a["id"] == b["id"]:
        return [reply(rej("Dua Wisp berbeda diperlukan", tips="💡 Tips: lihat daftar Wisp dengan <b>wisp</b>."))]
    for w in (a, b):
        if w["id"] in st["team"]:
            slot = st["team"].index(w["id"]) + 1
            return [reply(reject_styled("%s masih di tim" % wisp_name(w),
                              tips="💡 Tips: keluarkan dulu dengan <b>team %d off</b>." % slot))]
        if w["lv"] < 5:
            return [reply(reject_styled("%s harus minimal Lv5" % wisp_name(w), tips=tn))]
        if w["mood"] <= 40:
            return [reply(reject_styled("Mood %s harus di atas 40" % wisp_name(w), tips="💡 Tips: beri makan dengan <b>give &lt;id&gt; &lt;item&gt;</b>."))]
    if st["gold"] < 200:
        return [reply(rej("Gold kurang", money_rows(200, st["gold"]),
                          "💡 Tips: ambil hadiah dengan <b>daily</b>, atau cari gold lewat <b>explore &lt;lokasi&gt;</b>."))]
    rar = max(dex_of(a)[3], dex_of(b)[3], key=lambda r: list(BREED_TIME).index(r))
    dur = int(BREED_TIME[rar] * (1 - NEST_SPEED[n["lv"]]))
    pending = confirm_action(
        st, ["breed", str(a["id"]), str(b["id"])], [a["id"], b["id"], n["lv"], 200, dur],
        "Nest", "🥚", "breeding kedua Wisp ini", [
            ("🐾 <b>Induk</b>", [nm_id(a), nm_id(b)]),
            "🥚 <b>Link Egg</b> · menetas dalam %d menit" % int(dur / 60),
            "💰 Biaya: 200 G",
        ],
    )
    if pending is not None:
        return pending
    add_gold(st, -200)
    n["breed"] = {"p1": a["id"], "p2": b["id"], "hatch_ts": now() + dur, "nest_lv": n["lv"],
                  "ph": (wisp_maxhp(a) + wisp_maxhp(b)) / 2.0, "pa": (wisp_atk(a) + wisp_atk(b)) / 2.0}
    return [reply(frame("Nest", blk("🥚", "Breeding dimulai", [
        ("🐾 <b>Induk</b>", [nm_id(a), nm_id(b)]),
        "🥚 <b>Link Egg</b> · menetas dalam %d menit" % int(dur / 60), "💰 Biaya: 200 G"]),
        "💡 Tips: cek penetasan dengan <b>nest</b>.", icon="🥚"))]

def cmd_workbench(st, args, tg):
    if not st["workbench"]:
        return [reply(frame("Workbench", blk("⚒️", "Workbench belum dimiliki", ["💰 Harga: %d G" % WORKBENCH_COST, ("📦 Bahan:", matlines(WORKBENCH_MATS))]),
                            "💡 Tips: beli dengan <b>forge buy workbench</b>.", icon="⚒️"))]
    if st["recipes"]:
        sub = ["🧪 " + r for r in st["recipes"]]
        tips = "💡 Tips: eksperimen dengan <b>mix &lt;bahan1&gt; &lt;bahan2&gt; ...</b>, kalau gagal bahan dan gold kembali."
    else:
        sub = ["Belum ada resep ditemukan"]
        tips = "💡 Tips: gabungkan bahan dengan <b>mix &lt;bahan1&gt; &lt;bahan2&gt; ...</b> untuk menemukan resep."
    return [reply(frame("Workbench", blk("⚒️", "Workbench siap dipakai", [("📖 <b>Buku Resep</b>", sub)]),
                        tips, icon="⚒️"))]

MIXTIP = "💡 Tips: gabungkan bahan dengan <b>mix &lt;bahan1&gt; &lt;bahan2&gt; ...</b>."
def _gold_rej(need, st):
    return [reply(rej("Gold kurang", money_rows(need, st["gold"]),
                      "💡 Tips: ambil hadiah dengan <b>daily</b>, atau cari gold lewat <b>explore &lt;lokasi&gt;</b>."))]

def _confirm_craft(st, items, target, price, inputs):
    rarity = target.split(":")[-1]
    return confirm_action(
        st, ["mix", *items], [target, price, inputs], "Workbench", "⚒️",
        "crafting equipment %s" % rarity.capitalize(), [
            "✨ Hasil: %s" % game_item(target),
            "💰 Biaya: %d G" % price,
            ("📦 Bahan:", matlines(inputs)),
        ],
    )

def cmd_mix(st, args, tg):
    if not st["workbench"]:
        return [reply(rej("Kamu belum punya Workbench", tips="💡 Tips: beli dengan <b>forge buy workbench</b>."))]
    if not args:
        return [reply(rej("Format: mix <bahan1> <bahan2> ...", tips="💡 Tips: contoh <b>mix kayu kayu kayu</b>."))]
    items = sorted(args)
    def has(k, n):
        return st["bag"].get(k, 0) >= n
    def take(k, n):
        bag_take(st, k, n)
    if len(items) == 3 and items[0] == items[1] == items[2] and items[0] in PURE_OF:
        if not has(items[0], 3):
            return mix_fail(st)
        take(items[0], 3)
        out = PURE_OF[items[0]]
        bag_add(st, out, 1)
        return mix_ok(st, "Bahan Murni", "✨", "%s ×3 menjadi %s ×1" % (game_item(items[0]), game_item(out)), styled=True)
    if items == sorted(["pureessence", "pureessence", "purestone"]):
        if not (has("pureessence", 2) and has("purestone", 1)):
            return mix_fail(st)
        if st["gold"] < 300:
            return _gold_rej(300, st)
        take("pureessence", 2); take("purestone", 1); add_gold(st, -300)
        bag_add(st, "starflare", 1)
        return mix_ok(st, "Starflare", "🌟", "Cahaya kecil mengkristal jadi Starflare")
    eq = next((a for a in args if a in EQUIPMENT), None)
    if eq:
        rare_key = eq + ":rare"; epic_key = eq + ":epic"
        others = sorted(a for a in args if a != eq)
        if others == sorted(["pureessence", "pureessence", "purestone"]):
            if not (has(rare_key, 1) and has("pureessence", 2) and has("purestone", 1)):
                return mix_fail(st)
            if st["gold"] < 500:
                return _gold_rej(500, st)
            pending = _confirm_craft(
                st, items, epic_key, 500, {rare_key: 1, "pureessence": 2, "purestone": 1},
            )
            if pending is not None:
                return pending
            take(rare_key, 1); take("pureessence", 2); take("purestone", 1); add_gold(st, -500)
            bag_add(st, eq + ":epic", 1)
            return mix_ok(st, "Craft Epic", "🟣", "%s naik ke 🟣 Epic" % item_label(eq + ":epic"))
        if eq == "sigil":
            orbs = [a for a in others if a in LEG_SIGIL_OF_ORB]
            if len(orbs) == 1 and sorted(a for a in others if a != orbs[0]) == sorted(["pureessence"] * 3 + ["starflare"] * 2):
                if not (has(epic_key, 1) and has("pureessence", 3) and has("starflare", 2) and has(orbs[0], 1)):
                    return mix_fail(st)
                if st["gold"] < 2000:
                    return _gold_rej(2000, st)
                lk = LEG_SIGIL_OF_ORB[orbs[0]]
                pending = _confirm_craft(
                    st, items, lk + ":legendary", 2000,
                    {epic_key: 1, "pureessence": 3, "starflare": 2, orbs[0]: 1},
                )
                if pending is not None:
                    return pending
                take(epic_key, 1); take("pureessence", 3); take("starflare", 2); take(orbs[0], 1); add_gold(st, -2000)
                bag_add(st, lk + ":legendary", 1)
                return mix_ok(st, "Craft Legendary", "🟡", "%s lahir dari Glyph Epic dan %s" % (item_label(lk + ":legendary"), item_label(orbs[0])))
            return mix_fail(st)
        if others == sorted(["pureessence", "pureessence", "pureessence", "starflare", "starflare"]):
            if not (has(epic_key, 1) and has("pureessence", 3) and has("starflare", 2)):
                return mix_fail(st)
            if st["gold"] < 2000:
                return _gold_rej(2000, st)
            pending = _confirm_craft(
                st, items, eq + ":legendary", 2000,
                {epic_key: 1, "pureessence": 3, "starflare": 2},
            )
            if pending is not None:
                return pending
            take(epic_key, 1); take("pureessence", 3); take("starflare", 2); add_gold(st, -2000)
            bag_add(st, eq + ":legendary", 1)
            return mix_ok(st, "Craft Legendary", "🟡", "%s naik ke 🟡 Legendary" % item_label(eq + ":legendary"))
        return mix_fail(st)
    orb = next((a for a in args if a in ("emberorb", "tideorb", "bloomorb", "duskorb", "dawnorb")), None)
    if orb:
        others = sorted(a for a in args if a != orb)
        if others == ["pureherb"]:
            if not (has(orb, 1) and has("pureherb", 1)):
                return mix_fail(st)
            if st["gold"] < 400:
                return _gold_rej(400, st)
            take(orb, 1); take("pureherb", 1); add_gold(st, -400)
            el = orb.replace("orb", "")
            bag_add(st, "huedrop_" + el, 1)
            return mix_ok(st, "Hue Drop", "🌈", "Tercipta Hue Drop (%s)" % el.capitalize(),
                          "💡 Tips: beri ke Wisp dengan <b>give &lt;id&gt; huedrop_%s</b>." % el)
        return mix_fail(st)
    return mix_fail(st)

def mix_fail(st):
    return [reply(frame("Workbench", blk("⚠️", "Tidak ada reaksi", ["♻️ Bahan dan gold tidak terpakai."]),
                        "💡 Tips: coba kombinasi lain, resep yang berhasil tercatat di Buku Resep.", icon="⚒️"))]

def mix_ok(st, recipe, emoji, text, tips=None, *, styled=False):
    if recipe not in st["recipes"]:
        st["recipes"].append(recipe)
    return [reply(frame("Workbench", blk("✅", "Crafting berhasil", [text if styled else html_escape(text), "📖 Resep tercatat: " + recipe]),
                        tips or "💡 Tips: lihat Buku Resep dengan <b>workbench</b>.", icon="⚒️"))]
