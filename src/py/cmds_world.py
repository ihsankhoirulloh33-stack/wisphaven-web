# World commands: explore/battle/orb/flee/rune/reroll
import random
import re as _re
from engine import *
from gamedata import *

def wild_level(st):
    # v1.13: level musuh mengikuti level Wisp aktif (+-1, min 1, maks 50)
    w = active_wisp(st)
    base = w["lv"] if w else st["lv"]
    return max(1, min(50, base + random.choice([-1, 0, 1])))

def roll_wild(st, lockey):
    # returns dexnum
    bumped = st.pop("_compass_active", False)
    # legendary check first
    for dexnum, (loc, minlv, period, chance) in LEG_WILD.items():
        if loc != lockey or st["lv"] < minlv:
            continue
        if period == "night" and not is_night():
            continue
        if period == "day" and is_night():
            continue
        c = chance
        if period == "night" and now() < st.get("lantern_ts", 0):
            c *= 2
        if random.random() < c:
            return dexnum
    table = location_table(lockey)
    roll = random.uniform(0, sum(w for _, w, _ in table))
    acc = 0
    rarity, pool = table[0][0], table[0][2]
    for r, w, p in table:
        acc += w
        if roll <= acc:
            rarity, pool = r, p
            break
    if bumped:
        rarity = RARITY_UP.get(rarity, rarity)
        if rarity == "legendary":
            legs = legendary_wild_any(lockey, st)
            if legs:
                return random.choice(legs)
            rarity = "epic"
        pool = [n for n, (_, _, _, r) in SPECIES.items() if r == rarity and n not in BREEDING_ONLY
                and n in [x for _r, _w, pp in table for x in pp]] or [n for n, (_, _, _, r) in SPECIES.items()
                if r == rarity and n not in BREEDING_ONLY]
    return random.choice(pool)

def legendary_wild_any(lockey, st):
    out = []
    for dexnum, (loc, minlv, period, chance) in LEG_WILD.items():
        if loc == lockey and st["lv"] >= minlv:
            if period == "any" or (period == "night" and is_night()) or (period == "day" and not is_night()):
                out.append(dexnum)
    return out

def delayed(r):
    """Tandai balasan agar dikirim bot setelah animasi typing + jeda acak (pesan ke-2 explore)."""
    r["delay"] = EXPLORE_DELAY
    return r

def explore_buttons(st):
    """Tombol lokasi yang sudah terbuka, maks 3 per baris. Lokasi terkunci tidak muncul."""
    btns = [(EXPLORE_BTN[key], "cmd:explore %s" % key) for key in LOCATIONS
            if key in EXPLORE_BTN and (key in st["locations"] or (key == "ruins" and st.get("ruins_open")))]
    return [btns[i:i + 3] for i in range(0, len(btns), 3)]

# Variasi redaksi dipilih setelah hasil jelajah; jangan gunakan RNG gameplay.
_LOOT_FLAVOR = {
    "meadow": ("Kamu menyibak rumput yang masih basah.", "Cahaya menyelinap di sela bunga liar."),
    "ember": ("Abu tipis menutupi batu hitam di tepi kawah.", "Hembusan hangat menyibak lapisan abu."),
    "forest": ("Daun kering menumpuk di rongga akar pohon tua.", "Kamu berhenti di bawah naungan pakis."),
    "shore": ("Air surut memperlihatkan lekukan pasir basah.", "Kamu membalik sepotong kayu apung di tepi air."),
    "cave": ("Tetes air jatuh dari langit-langit gua.", "Bunyi langkahmu bergema sampai lorong buntu."),
    "ridge": ("Angin di punggung bukit menyibak rumput pendek.", "Cahaya menyentuh penanda jalan di punggung bukit."),
    "ruins": ("Kamu menyapu debu dari ambang pintu batu.", "Akar-akar tua membelah ubin di depanmu."),
}
_EMPTY_FLAVOR = {
    "meadow": "Sehelai daun melintas di jalan. Selain itu, tak ada yang kamu bawa pulang.",
    "ember": "Angin membawa abu melintasi lereng. Kali ini jalurnya sepi.",
    "forest": "Kamu mengikuti jejak kecil sampai ke semak, tapi jejaknya hilang di sana.",
    "shore": "Kamu menyusuri garis air sampai ombak menghapus jejak kakimu. Kali ini, tak ada yang dibawa pulang.",
    "cave": "Tetesan air tetap terdengar setelah langkahmu berhenti. Lorongnya kosong.",
    "ridge": "Yang terdengar cuma rumput bergesekan. Kali ini tasmu tetap seperti semula.",
    "ruins": "Kamu mengintip di balik pilar, tapi yang tersisa hanya debu.",
}

def loot_view(key, title, narrative, rows, *, found=True):
    intro = "" if not found else random.SystemRandom().choice(_LOOT_FLAVOR[key]) + " "
    return blocks(blk("✅" if found else "🍃", title),
                  intro + narrative, "\n".join(L2 + row for row in rows))

def cmd_explore(st, args, tg):
    if not args:
        opn, lck = [], []
        available = []
        for key, (disp, lvl) in LOCATIONS.items():
            is_open = key in st["locations"] or (key == "ruins" and st.get("ruins_open"))
            if key == "ruins" and not st.get("ruins_open"):
                continue
            if is_open:
                opn.append(location_name(key))
                available.append([(disp, "cmd:explore %s" % key)])
            else:
                lck.append("%s · Lv%d" % (location_name(key), lvl))
        body = blocks(blk("📍", "Terbuka", opn), blk("🔒", "Terkunci", lck) if lck else None)
        return [reply(frame("Explore", body,
                            "💡 Tips: mulai jelajah dengan <b>explore meadow</b>.", icon="🗺️"), available)]

    lockey = args[0]
    if lockey not in LOCATIONS:
        return [reply(reject("<i>Lokasi tidak dikenal.</i>",
                             "💡 <i>Tips: Lihat lokasi dengan</i> <b><i>explore</i></b><i>.</i>"))]
    disp, lvl = LOCATIONS[lockey]
    if lockey == "ruins" and not st.get("ruins_open"):
        return [reply(reject("<i>Forgotten Ruins masih tersembunyi.</i>",
                             "💡 <i>Tips: Buka dengan</i> <b><i>use oldmap</i></b> <i>(Old Map dari Bazaar).</i>"))]
    if st["lv"] < lvl:
        return [reply(reject("<i>Butuh Tamer Lv%d untuk ke %s.</i>" % (lvl, disp)))]
    if st["stamina"] <= 0:
        return [reply(reject("Stamina habis", "💡 Tips: tunggu stamina pulih sebelum jelajah lagi.",
                             ["⚡ Stamina: 0/20", "⏳ Pulih 1 stamina setiap 5 menit"]))]
    if st.get("pending"):
        if st["pending"].get("beaten"):
            return [reply(reject("<i>Wisp liar yang melemah masih di depanmu.</i>",
                                 "💡 <i>Tips: Tangkap dengan</i> <b><i>orb clay</i></b> <i>atau</i> <b><i>orb aura</i></b><i>, atau pergi dengan</i> <b><i>flee</i></b><i>.</i>"))]
        return [reply(reject("<i>Selesaikan dulu pertemuan dengan Wisp liar ini.</i>",
                             "💡 <i>Tips: Pilih</i> <b><i>battle</i></b><i>,</i> <b><i>orb aura</i></b><i>, atau</i> <b><i>flee</i></b><i>.</i>"))]
    st["stamina"] -= 1
    msgs = []
    msgs += gain_tamer_exp(st, 5)
    w = active_wisp(st)
    if w:
        msgs += gain_wisp_exp(w, 6 + w["lv"] // 2)
    msgs += quest_progress(st, "explore")
    compass = st.get("compass", False)
    if compass:
        st["compass"] = False
        st["_compass_active"] = True
        result = "wild"
    else:
        result = random.choices(["wild", "gold", "orb", "bite", "bahan", "zonk"],
                                weights=[15, 20, 13, 13, 20, 20])[0]
    shiny_rate = 0.002 * (5 if st.get("_compass_active") else 1)
    wait_msg = random.choice(EXPLORE_WAIT[lockey])
    if result == "wild":
        dexnum = roll_wild(st, lockey)
        lvl2 = wild_level(st)
        name, emoji, el, rar = SPECIES[dexnum]
        hp, atk = wisp_stats(rar, lvl2)
        shiny = random.random() < shiny_rate
        st["pending"] = {"type": "wild", "dex": dexnum, "lv": lvl2, "hp": hp, "hpmax": hp, "shiny": shiny,
                         "runes": None, "rune": None, "rerolled": False, "log": []}
        body = blk("👀", "Wisp liar muncul!", [
            ("%s · %s%s" % (entity_name(emoji, name), rarity_icon(rar), " ✨" if shiny else ""),
             ["%s · Lv%d" % (element_name(el), lvl2), "❤️ HP: %d/%d · ⚔️ ATK: %d" % (hp, hp, atk)]),
            "✨ EXP Tamer +5"])
        tips = "💡 Tips: mulai pertarungan dengan <b>battle</b>."

        kb = [[("⚔️ Battle", "cmd:battle"), ("🔮 Orb", "cmd:orbmenu"), ("🏃 Flee", "cmd:flee")]]
        body = join_msgs(body, msgs)
        return [reply(wait_msg), delayed(reply(frame(disp, body, tips, icon=LOCATION_ICONS[lockey]), kb))]
    st.pop("_compass_active", None)
    EXPT = "✨ EXP Tamer +5"
    again = "lanjut jelajah dengan <b>explore %s</b>" % lockey
    if result == "gold":
        g = random.randint(*GOLD_EXPLORE)
        add_gold(st, g)
        body = loot_view(lockey, "Berhasil!", "Kamu memungut <b>%d G</b>." % g, [EXPT])
        tips = "💡 Tips: %s, atau cek isi tas dengan <b>bag</b>." % again
    elif result == "orb":
        if lockey in LOC_ORB and random.random() < 0.25:
            k = random.choice(LOC_ORB[lockey])
        else:
            k = random.choice(["clayorb", "clayorb", "clayorb", "silverorb"])
        bag_add(st, k, 1)
        body = loot_view(lockey, "Berhasil!", "Terselip %s ×1." % game_item(k), [EXPT])
        tips = "💡 Tips: lihat isi tas dengan <b>bag</b>, atau %s." % again
    elif result == "bite":
        bag_add(st, "bite", 1)
        body = loot_view(lockey, "Berhasil!", "Kamu membawa pulang %s ×1." % game_item("bite"), [EXPT])
        tips = "💡 Tips: lihat isi tas dengan <b>bag</b>, atau %s." % again
    elif result == "bahan":
        khas = None
        for kk, kp, kmin, kmax in KHAS_LOC.get(lockey, []):
            if random.random() < kp:
                khas = (kk, random.randint(kmin, kmax))
                break
        if khas:
            kk, n = khas
            kn, ke, kr, kprice = KHAS[kk]
            bag_add(st, kk, n)
            msgs += quest_progress(st, "gather", n)
            body = loot_view(lockey, "Berhasil!", "Kamu menemukan %s ×%d · %s." %
                             (game_item(kk), n, rarity_icon(kr)),
                             ["💰 Nilai jual: %d G per item" % kprice, EXPT])

            tips = "💡 Tips: lihat isi tas dengan <b>bag 4</b>, atau jual ke NPC dengan <b>sell %s %d</b>." % (typed_name(kk), n)
        else:
            qmin, qmax = MAT_QTY_RUINS if lockey == "ruins" else MAT_QTY
            n = random.randint(qmin, qmax)
            keys = list(MATERIALS.keys())
            weights = [MATERIALS[k][1] for k in keys]
            k = random.choices(keys, weights=weights)[0]
            bag_add(st, k, n)
            msgs += quest_progress(st, "gather", n)
            body = loot_view(lockey, "Berhasil!", "Kamu mengumpulkan %s ×%d." % (game_item(k), n),
                             ["💰 Nilai jual: %d G per item" % MATERIALS[k][2], EXPT])

            tips = "💡 Tips: lihat isi tas dengan <b>bag</b>, atau jual ke NPC dengan <b>sell %s %d</b>." % (typed_name(k), n)
    else:
        body = loot_view(lockey, "Belum ada temuan", _EMPTY_FLAVOR[lockey], [EXPT], found=False)
        tips = "💡 Tips: coba lagi dengan <b>explore %s</b>." % lockey
    body = join_msgs(body, msgs)
    return [reply(wait_msg), delayed(reply(frame(disp, body, tips, icon=LOCATION_ICONS[lockey]), explore_buttons(st)))]

NOWILD = "Tidak ada Wisp liar di depanmu"
NOWILD_TIP = "💡 Tips: cari Wisp liar dengan <b>explore &lt;lokasi&gt;</b>."
STRIKE_TIP = "💡 Tips: tangkap dengan <b>orb clay</b> atau <b>orb aura</b>, atau pergi dengan <b>flee</b>."

def cmd_orbmenu(st, args, tg):
    if wisp_capacity_full(st):
        return [reply(wisp_capacity_rejection(st))]
    if not st.get("pending"):
        return [reply(rej(NOWILD, tips=NOWILD_TIP))]
    kb = [[("⚪ Clay", "cmd:orb clay"), ("⚪ Silver", "cmd:orb silver"), ("🟡 Gold", "cmd:orb gold")],
          [("✨ Aura (elemen)", "cmd:orb aura")]]
    p = st["pending"]
    name, emoji, _, rar = SPECIES[p["dex"]]
    return [reply(frame("Orb", blk("🔮", "<b>Pilih Orb untuk</b> %s" % entity_name(emoji, name),
                                 ["⭐ Lv%d · %s" % (p["lv"], rarity_icon(rar))], styled_title=True),
                        "💡 Tips: lempar dengan <b>orb clay</b>.", icon="🔮"), kb)]

def cmd_flee(st, args, tg):
    if not st.get("pending"):
        return [reply(rej(NOWILD, tips=NOWILD_TIP))]
    name, emoji, _, _ = SPECIES[st["pending"]["dex"]]
    st["pending"] = None
    return [reply(frame("Kabur", blk("🏃", "Kamu mundur", ["%s kembali ke semak." % entity_name(emoji, name)]),
                        "💡 Tips: jelajah lagi dengan <b>explore meadow</b>.", icon="🏃"))]

def cmd_orb(st, args, tg):
    if wisp_capacity_full(st):
        return [reply(wisp_capacity_rejection(st))]
    p = st.get("pending")
    if not p:
        return [reply(rej(NOWILD, tips=NOWILD_TIP))]
    kind = args[0] if args else ""
    dexnum = p["dex"]
    name, emoji, el, rar = SPECIES[dexnum]
    if kind == "aura":
        key = el + "orb"
        if st["bag"].get(key, 0) <= 0:
            return [reply(rej("Tidak ada Orb elemen yang cocok",
                              tips="💡 Tips: pakai <b>orb clay</b>, <b>orb silver</b>, atau <b>orb gold</b>."))]
    else:
        key = {"clay": "clayorb", "silver": "silverorb", "gold": "goldorb"}.get(kind)
        if not key:
            return [reply(rej("Jenis Orb tidak dikenal",
                              tips="💡 Tips: pilih <b>orb clay</b>, <b>orb silver</b>, <b>orb gold</b>, atau <b>orb aura</b>."))]
    if st["bag"].get(key, 0) <= 0:
        return [reply(rej("%s habis" % item_label(key), tips="💡 Tips: beli Orb di <b>forge</b> atau Bazaar."))]
    orname, _price, multo, elemneed = ORBS[key]
    if elemneed and elemneed != el:
        return [reply(rej("%s hanya cocok untuk Wisp elemen %s" % (orname, elemneed.capitalize()),
                          tips="💡 Tips: pakai <b>orb clay</b>, <b>orb silver</b>, atau <b>orb gold</b>."))]
    bag_take(st, key, 1)
    lost = 1.0 - (p["hp"] / p["hpmax"]) if p["hpmax"] else 0
    chance = min(0.95, CATCH_BASE[rar] * multo * (1 + 0.5 * lost))
    if random.random() < chance:
        st["pending"] = None
        w = wisp_new(st, dexnum, min(p["lv"], CATCH_LV_CAP), aff=20, mood=60, shiny=p.get("shiny", False))
        if dexnum not in st["dex"]:
            st["dex"].append(dexnum)
        msgs = quest_progress(st, "catch") + check_badges(st, caught_wild=True)
        shiny = " ✨" if w.get("shiny") else ""
        body = blk("🎉", "Wisp tertangkap!", [
            ("%s · %s%s" % (wisp_name(w), rarity_icon(rar), shiny),
             ["⭐ Lv%d" % w["lv"], "🆔 #%d" % w["id"]])])
        body = join_msgs(body, msgs)
        return [reply(frame("Tangkap", body,
                            "💡 Tips: lihat Wisp barumu dengan <b>wispinfo %d</b>." % w["id"], icon="🔮"))]
    st["pending"] = None
    body = blk("💨", "%s lepas!" % entity_name(emoji, name),
               ["%s ×1 terpakai." % game_item(key), "🌫️ Pertemuan selesai."], styled_title=True)
    return [reply(frame("Tangkap", body, "💡 Tips: cari Wisp liar lagi dengan <b>explore meadow</b>.", icon="🔮"))]

def battle_wisp_rejection(st, w):
    if w is None:
        return rej("Tidak ada Wisp aktif", ["🐾 Battle membutuhkan Wisp aktif di slot 1."],
                   "💡 Tips: isi slot aktif dengan <b>team 1 &lt;id&gt;</b>.")
    if breeding_parent(st, w["id"]):
        return rej("Wisp aktif sedang breeding", tips="💡 Tips: tunggu Link Egg menetas atau pilih Wisp lain.")
    if w["hp"] <= 0:
        return reject_styled("%s pingsan" % wisp_name(w),
                             tips="💡 Tips: beri makanan dengan <b>give %d bite</b> atau pilih <b>rest</b>." % w["id"])
    return None

def cmd_battle(st, args, tg):
    p = st.get("pending")
    if not p:
        return [reply(rej(NOWILD, tips=NOWILD_TIP))]
    w = active_wisp(st)
    reason = battle_wisp_rejection(st, w)
    if reason:
        return [reply(reason)]
    if w.get("resting"):
        w["resting"] = False
    if p.get("beaten"):
        return [reply(rej("%s sudah melemah" % SPECIES[p["dex"]][0], ["⚔️ Battle-nya sudah selesai"], STRIKE_TIP))]
    if not p.get("runes"):
        el = dex_of(w)[2]
        p["runes"] = random.sample(["might", "swift", "lucky", "heal", el], 3)
        return rune_view(p, include_reroll_button=True)

    return [reply(rej("Pilih Rune dulu", tips="💡 Tips: pilih dengan <b>rune 1</b>, <b>rune 2</b>, atau <b>rune 3</b>."))]

def cmd_reroll(st, args, tg):
    p = st.get("pending")
    if not p or not p.get("runes"):
        return [reply(rej("Tidak ada Rune untuk di-reroll", tips="💡 Tips: mulai dengan <b>battle</b>."))]
    if p.get("beaten"):
        return [reply(rej("Battle sudah selesai", ["💫 Wisp liar melemah di depanmu"], STRIKE_TIP))]
    w = active_wisp(st)
    reason = battle_wisp_rejection(st, w)
    if reason:
        return [reply(reason)]
    if p.get("rerolled"):
        if st["gold"] < 50:
            return [reply(rej("Gold kurang", money_rows(50, st["gold"]),
                              "💡 Tips: ambil hadiah dengan <b>daily</b>, atau pilih Rune dengan <b>rune 1</b>."))]
        add_gold(st, -50)
    p["rerolled"] = True
    el = dex_of(w)[2]
    p["runes"] = random.sample(["might", "swift", "lucky", "heal", el], 3)
    return rune_view(p)

def rune_view(p, include_reroll_button=False):
    rows = []
    for i, rk in enumerate(p["runes"]):
        name, description = RUNES[rk]
        if rk in ("lucky", "dusk"):
            description = "Crit +%d poin persentase" % (10 if rk == "lucky" else 15)
        elif rk == "heal":
            description = "Pulih 3% HP tiap ronde"
        elif rk == "swift":
            description = "Serang duluan"
        rows.append(("<b>[ %d ]</b> %s" % (i + 1, entity_name(RUNE_EMOJI[rk], name)), [description]))
    rows.append(("🔄 <b>Reroll</b>", ["50 G" if p.get("rerolled") else "Gratis"]))
    kb = [[("%s %s" % (RUNE_EMOJI[rk], RUNES[rk][0]), "cmd:rune %d" % (i + 1))
           for i, rk in enumerate(p["runes"])]]
    if include_reroll_button:
        kb.append([("🔄 Reroll", "cmd:reroll")])
    return [reply(frame("Rune", blk("🎲", "Pilih 1 Rune", rows),
                        "💡 Tips: pilih dengan <b>rune 1</b>, <b>rune 2</b>, atau <b>rune 3</b>.", icon="🎲"), kb)]

def cmd_rune(st, args, tg):
    p = st.get("pending")
    if not p or not p.get("runes"):
        return [reply(rej("Tidak ada pilihan Rune yang aktif", tips="💡 Tips: mulai dengan <b>battle</b>."))]
    if p.get("beaten"):
        return [reply(rej("Battle sudah selesai", ["💫 Wisp liar melemah di depanmu"], STRIKE_TIP))]
    idx = int(args[0]) if args and args[0].isdigit() else 0
    if not (1 <= idx <= 3):
        return [reply(rej("Pilih rune 1, rune 2, atau rune 3", tips="💡 Tips: contoh <b>rune 1</b>."))]
    reason = battle_wisp_rejection(st, active_wisp(st))
    if reason:
        return [reply(reason)]
    p["rune"] = p["runes"][idx - 1]
    return run_battle(st)

def equip_bonuses(w):
    # Aggregate bonuses from all equipped items.
    b = {"hp_pct": 0.0, "atk_pct": 0.0, "crit_pct": 0.0, "regen_pct": 0.0, "dr_pct": 0.0, "first": False}
    elems = {}
    for slot, e in w.get("equip", {}).items():
        if not e:
            continue
        key = e["item"]
        m = EQUIP_MULT[e["rarity"]]
        name, slotname, setel = EQUIP_ALL[key]
        if setel:
            elems[setel] = elems.get(setel, 0) + 1
        if key == "woolcollar": b["hp_pct"] += 3 * m
        elif key == "thorncollar": b["atk_pct"] += 2 * m
        elif key == "mooncollar": b["crit_pct"] += 2 * m
        elif key == "frostcollar": b["dr_pct"] += 2 * m
        elif key == "heartcollar": b["regen_pct"] += 1 * m
        elif key == "reedanklet": b["hp_pct"] += 2 * m
        elif key == "dewanklet": b["regen_pct"] += 1 * m
        elif key == "springanklet": b["atk_pct"] += 2 * m
        elif key == "dashanklet": b["first"] = True; b["hp_pct"] += 1 * m
        elif key == "anchoranklet": b["hp_pct"] += 1 * m
        elif key == "sigil": b["atk_pct"] += 1 * m; b["hp_pct"] += 1 * m
        elif key == "inferno": b["atk_pct"] += 24 + (8 if "ember" in wisp_elem(w) else 0)
        elif key == "maelstrom": b["hp_pct"] += 24 + (8 if "tide" in wisp_elem(w) else 0)
        elif key == "kyorileaf": b["regen_pct"] += 6 + (2 if "bloom" in wisp_elem(w) else 0)
        elif key == "umbra": b["crit_pct"] += 16 + (6 if "dusk" in wisp_elem(w) else 0)
        elif key == "solarcrown": b["dr_pct"] += 16 + (5 if "dawn" in wisp_elem(w) else 0)
        elif key == "heartstringanklet": b["hp_pct"] += 2 * m; b["regen_pct"] += 2 * m
        elif key == "promisecollar": b["hp_pct"] += 3 * m; b["regen_pct"] += 1 * m
        elif key == "moonlighttrinket": b["crit_pct"] += 2 * m; b["hp_pct"] += 2 * m
        elif key == "dewdroptrinket": b["hp_pct"] += 2 * m
        elif key == "petaltrinket": b["regen_pct"] += 1 * m
        elif key == "pebblefang": b["atk_pct"] += 2 * m
        elif key == "sparkfang": b["crit_pct"] += 2 * m
        elif key == "venomfang": b["atk_pct"] += 3 * m
        elif key == "emberfang": b["atk_pct"] += (4 if "ember" in wisp_elem(w) else 2) * m
        elif key == "glassfang": b["atk_pct"] += 4 * m; b["hp_pct"] -= 2 * m
    # set bonus
    for el, cnt in elems.items():
        big = cnt >= 5
        small = cnt >= 3
        if not small:
            continue
        if el == "ember": b["atk_pct"] += 10 if big else 4
        elif el == "tide": b["hp_pct"] += 10 if big else 4
        elif el == "bloom": b["regen_pct"] += 3 if big else 1
        elif el == "dusk": b["crit_pct"] += 8 if big else 3
        elif el == "dawn": b["dr_pct"] += 8 if big else 3
    return b

def synergy_bonuses(st):
    b = {"hp_pct": 0.0, "atk_pct": 0.0, "crit_pct": 0.0, "regen_pct": 0.0, "dr_pct": 0.0}
    counts = {}
    for wid in st["team"]:
        if wid:
            w = wisp_of(st, wid)
            if w:
                for el in wisp_elem(w):
                    counts[el] = counts.get(el, 0) + 1
    for el, cnt in counts.items():
        big = cnt >= 3
        small = cnt >= 2
        if not small:
            continue
        if el == "ember": b["atk_pct"] += 16 if big else 8
        elif el == "tide": b["hp_pct"] += 16 if big else 8
        elif el == "bloom": b["regen_pct"] += 4 if big else 2
        elif el == "dusk": b["crit_pct"] += 10 if big else 5
        elif el == "dawn": b["dr_pct"] += 10 if big else 5
    return b

def run_battle(st):
    p = st["pending"]
    w = active_wisp(st)
    name, emoji, el, rar = SPECIES[p["dex"]]
    rune = p.get("rune")
    welems = wisp_elem(w)  # v1.13: rune elemen dicek ke elemen Wisp pemain
    eb = equip_bonuses(w)
    sb = synergy_bonuses(st)
    atk_pct = eb["atk_pct"] + sb["atk_pct"] + (10 if rune == "might" else 0) + (20 if rune == "ember" and "ember" in welems else 0)
    hp_pct = eb["hp_pct"] + sb["hp_pct"] + (20 if rune == "tide" and "tide" in welems else 0)
    crit_pct = 10 + eb["crit_pct"] + sb["crit_pct"] + (10 if rune == "lucky" else 0) + (15 if rune == "dusk" and "dusk" in welems else 0)
    regen_pct = eb["regen_pct"] + sb["regen_pct"] + (3 if rune == "heal" else 0) + (4 if rune == "bloom" and "bloom" in welems else 0)
    dr_pct = eb["dr_pct"] + sb["dr_pct"] + (15 if rune == "dawn" and "dawn" in welems else 0)
    tonic = active_tonic(w)
    if tonic:
        key = tonic["item"]
        bonus = TONICS[key][2]
        if key == "tonic":
            atk_pct += bonus
        elif key == "grandtonic":
            dr_pct += bonus
        elif key == "focustonic":
            crit_pct += bonus
    atk0 = wisp_atk(w)
    patk = round(atk0 * (1 + atk_pct / 100.0)) + (3 if w.get("loaf", 0) > 0 else 0)
    pmaxhp = round(wisp_maxhp(w) * (1 + hp_pct / 100.0))
    php = min(w["hp"], pmaxhp)
    ehpmax = max(1, round(p["hpmax"] * ENEMY_HP_MULT))  # v1.13: pengali hanya di battle
    ehp = max(1, round(p["hp"] * ENEMY_HP_MULT)) if p["hp"] > 0 else 0
    php0, ehp0 = php, ehp
    eatk = round(wisp_stats(rar, p["lv"])[1] * ENEMY_ATK_MULT)
    first = w["lv"] > p["lv"] or (w["lv"] == p["lv"]) or rune == "swift" or eb["first"]
    player = wisp_name(w)
    enemy = entity_name(emoji, name)
    log = []
    rnd = 0
    while php > 0 and ehp > 0 and rnd < 60:
        rnd += 1
        order = [("p", "e")] if first else [("e", "p")]
        order.append(("e", "p") if first else ("p", "e"))
        for atk_side, def_side in order:
            if php <= 0 or ehp <= 0:
                break
            if atk_side == "p":
                dmg = patk + random.randint(0, 3)
                crit = random.random() * 100 < crit_pct
                if crit:
                    dmg = round(dmg * 1.5)
                ehp -= dmg
                log.append("[R%d] %s menyerang %s · %d damage %s" % (rnd, player, enemy, dmg, "💥" if crit else "⚔️"))
            else:
                dmg = eatk + random.randint(0, 3)
                dmg = round(dmg * (1 - dr_pct / 100.0))
                crit = random.random() * 100 < 10
                if crit:
                    dmg = round(dmg * 1.5)
                php -= dmg
                log.append("[R%d] %s menyerang %s · %d damage %s" % (rnd, enemy, player, dmg, "💥" if crit else "⚔️"))
        if regen_pct > 0 and php > 0:
            php = min(pmaxhp, php + round(pmaxhp * regen_pct / 100.0))
    if w.get("loaf", 0) > 0:
        w["loaf"] -= 1
    w["hp"] = max(0, php)
    msgs = []
    extra_rows = []
    if tonic and rnd:
        tonic["battles"] -= 1
        label = consumable_name(tonic["item"])
        if tonic["battles"] > 0:
            extra_rows.append("%s · sisa %d battle" % (label, tonic["battles"]))
        else:
            w.pop("tonic", None)
            extra_rows.append("Efek %s habis." % label)
    if rnd and 0 < php < pmaxhp * 0.3:
        for i in range(st["pack"]["slots"]):
            it = st["pack"]["items"][i]
            if it and st["pack"]["auto"][i] and it[0] in WISP_FOOD and it[1] > 0:
                heal_rows = feed_wisp(st, w, it[0], hp_max=pmaxhp)
                php = w["hp"]
                st["pack"]["items"][i] = (it[0], it[1] - 1) if it[1] > 1 else None
                extra_rows.append(("🎒 Auto Pack memakai %s" % consumable_name(it[0]), heal_rows))
                msgs += quest_progress(st, "feed")
                break
    win = ehp <= 0
    pname = player
    if win:
        g = round((10 + 3 * p["lv"]) * random.uniform(0.8, 1.2))
        add_gold(st, g)
        before_aff, before_mood = w["aff"], w["mood"]
        gain_aff(st, w, 2)
        w["mood"] = min(100, w["mood"] + 3)
        daff, dmood = w["aff"] - before_aff, w["mood"] - before_mood
        te = 5 + p["lv"]
        we = 10 + 6 * p["lv"]
        msgs += gain_tamer_exp(st, te)
        msgs += gain_wisp_exp(w, we)
        for i in (1, 2):
            sw = wisp_of(st, st["team"][i]) if st["team"][i] else None
            if sw:
                msgs += gain_wisp_exp(sw, int(we * 0.5))
        msgs += quest_progress(st, "win")
        res = blk("🏆", "Menang!", [
            "%s melemah dan masih bisa ditangkap." % enemy,
            "💰 +%d G · ✨ EXP Tamer +%d" % (g, te),
            "✨ EXP %s +%d · 💞 Affection +%d · 😊 Mood +%d" % (pname, we, daff, dmood),
            "❤️ HP akhir %s: %d/%d" % (pname, max(0, php), pmaxhp)])

    else:
        before_mood = w["mood"]
        w["mood"] = max(0, w["mood"] - 5)
        te = 2
        we = int((10 + 6 * p["lv"]) / 2)
        msgs += gain_tamer_exp(st, te)
        msgs += gain_wisp_exp(w, we)
        res = blk("💔", "Kalah", [
            "%s kabur dan tidak bisa ditangkap." % enemy,
            "✨ EXP Tamer +%d · ✨ EXP %s +%d" % (te, pname, we),
            "😊 Mood −%d · ❤️ HP akhir %s: %d/%d" % (before_mood - w["mood"], pname, max(0, php), pmaxhp)])
    vrows = ["%s #%d · Lv%d · ❤️ %d/%d" % (pname, w["id"], w["lv"], php0, pmaxhp),
             "%s · Lv%d · ❤️ %d/%d" % (enemy, p["lv"], ehp0, ehpmax)]
    if rune:
        vrows.append("🎲 Rune: %s" % entity_name(RUNE_EMOJI[rune], RUNES[rune][0]))
    body = blocks(blk("⚔️", "Pertarungan", vrows), blk("🥊", "Ronde", log[-8:]), res,
                  blk("✨", "Efek Battle", extra_rows) if extra_rows else None)
    body = join_msgs(body, msgs)

    if win:
        p["hp"] = 0
        p["beaten"] = True
        p["runes"] = None
        p["rune"] = None
        kb = [[("🔮 Orb", "cmd:orbmenu"), ("🏃 Flee", "cmd:flee")]]
        return [reply(frame("Battle", body,
                            "💡 Tips: coba tangkap dengan <b>orb clay</b>.",
                            icon="⚔️"), kb)]
    st["pending"] = None
    return [reply(frame("Battle", body,
                        "💡 Tips: pulihkan Wisp dengan <b>give %d bite</b>." % w["id"],
                        icon="⚔️"))]
