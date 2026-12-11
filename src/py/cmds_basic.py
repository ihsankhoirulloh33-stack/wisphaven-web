# Basic commands: start/name/starter/help/profile/menu/bag/pack/team/wisp/release/daily/quest  (v1.12: template baku)
import random
from engine import *
from gamedata import *

def cmd_start(st, args, tg_name):
    if not st.get("started"):
        st["started"] = True
        story = ("<i>Kabut tipis turun di lembah. Lentera tua berkedip, "
                 "dan dari balik semak seekor Wisp kecil mengintip.</i>")
        tam = blk("👤", "Tamer", [
            "👤 <b>%s</b> · %s" % (html_escape(st["name"]), html_escape(st["id_tamer"])),
            "⭐ Lv1 · 💰 300 G · ⚡ Stamina 20/20",
            ("🎒 <b>Bekal awal</b>", ["%s ×5 · %s ×2" % (game_item("clayorb"), game_item("tonic")),
                                     "%s ×3" % game_item("bite")])])
        picks = ["🎁 Gratis · Lv3 · Affection 20 · Mood 60"]
        kb = []
        for i, (dex, key) in enumerate(STARTERS.items(), 1):
            name, emoji, el, rarity = SPECIES[dex]
            picks.append("<b>[ %d ]</b> %s · %s · %s" % (i, entity_name(emoji, name), rarity_icon(rarity), element_name(el)))
            kb.append(("%s %s" % (emoji, name), "cmd:starter " + key))
        return [reply(frame("Misty Haven Valley", blocks(story, tam, blk("🐾", "Pilih Wisp pertamamu", picks)),
                            "💡 Tips: pilih starter, misalnya dengan <b>starter pondling</b>.", icon="📍"), [kb])]
    body = blk("👋", "Selamat datang kembali", ["👤 <b>%s</b>" % html_escape(st["name"])])
    return [reply(frame("Misty Haven Valley", body, "💡 Tips: buka menu utama dengan <b>menu</b>.",
                        icon="📍"), main_menu_kb())]

def clean_name(raw):
    return raw.replace("<", "").replace(">", "").strip()[:24]

def cmd_name(st, args, tg):
    nm_ = clean_name(" ".join(args)) if args else ""
    if not nm_:
        return [reply(rej("Nama tidak boleh kosong", tips="💡 Tips: ketik misalnya <b>name Makio</b>."))]
    st["name"] = nm_
    return [reply(frame("Tamer", blk("✅", "Nama tercatat", ["👤 Nama: <b>%s</b>" % html_escape(st["name"])]),
                        "💡 Tips: lihat profilmu dengan <b>profile</b>.", icon="👤"))]

def cmd_starter(st, args, tg):
    if st.get("starter_chosen", bool(st.get("dex"))) or st["team"][0]:
        return [reply(rej("Kamu sudah punya starter", tips="💡 Tips: cari Wisp liar dengan <b>explore meadow</b>."))]
    pick = {"pondling": 9, "fledge": 22, "kindlet": 2, "1": 9, "2": 22, "3": 2}.get(args[0] if args else "")
    if not pick:
        return [reply(rej("Pilihan tidak dikenal",
                          tips="💡 Tips: pilih <b>starter pondling</b>, <b>starter fledge</b>, atau <b>starter kindlet</b>."))]
    if wisp_capacity_full(st):
        return [reply(wisp_capacity_rejection(st))]
    w = wisp_new(st, pick, 3, aff=20, mood=60)
    st["starter_chosen"] = True
    st["team"][0] = w["id"]
    if pick not in st["dex"]:
        st["dex"].append(pick)
    _, _, element, rar = dex_of(w)
    body = blk("🐾", "%s melompat ke bahumu!" % wisp_name(w),
               ["%s · %s · Lv%d" % (element_name(element), rarity_icon(rar), w["lv"]),
                "⚔️ Masuk slot 1 sebagai Wisp aktif"], styled_title=True)
    tips = "💡 Tips: mulai jelajah dengan <b>explore meadow</b>."

    body = join_msgs(body, check_badges(st))
    return [reply(frame("Misty Haven Valley", body, tips, icon="📍"))]

def cmd_help(st, args, tg):
    rows = [
        ("👤", "Tamer", [
            ("profile", "lihat profil"), ("bag", "lihat tas", [("bag 1 sampai bag 4", "buka isi per kategori")]),
            ("name <nama>", "ganti nama"), ("daily / quest", "hadiah dan tugas harian"),
            ("badge", "lihat badge yang dimiliki", [("use <badge>", "pakai badge"),
                                                   ("revoke <badge>", "kembalikan badge aktif ke inventori")])]),
        ("🗺️", "Petualangan", [
            ("explore <lokasi>", "jelajah"), ("battle / rune <nomor>", "bertarung dan pilih Rune"),
            ("orb clay / orb silver / orb gold / orb aura", "tangkap Wisp"), ("flee", "tinggalkan pertemuan")]),
        ("🐾", "Wisp & Rumah", [
            ("wisp / wisp <halaman>", "daftar Wisp"), ("wispinfo <id>", "detail Wisp"), ("team <slot> <id> / team <slot> off", "isi atau kosongkan slot"),
            ("rumah / play / rest", "aktivitas Rumah"), ("give <id> <item>", "beri makanan atau Tonic"), ("release <id>", "lepas Wisp")]),
        ("🛒", "Toko & Pack", [
            ("toko / <nama toko>", "daftar atau buka toko", [("<toko> buy <item> <jumlah>", "beli item")]),
            ("notif <on/off> bazaar", "atur notifikasi Wanderer"),
            ("sell <bahan> <jumlah>", "jual bahan"), ("pack", "lihat isi Pack", [
                ("pack add <item> <jumlah>", "simpan item"), ("pack take <slot> <jumlah>", "ambil item"),
                ("pack auto <slot>", "atur Auto makanan")])]),
        ("⚒️", "Equipment, Nest & Craft", [
            ("equipment <slot>", "cek equipment dan efeknya"),
            ("equip <id> <item> / unequip <id> <slot>", "pasang atau lepas equipment"),
            ("nest / nest build / nest upgrade", "kelola Nest"), ("breed <id1> <id2>", "mulai breeding"),
            ("workbench / mix <bahan...>", "crafting"), ("use <item>", "pakai item Tamer atau item eksplorasi"),
            ("menu", "buka menu utama")]),
    ]
    def line(command, description):
        return "<b>%s</b> · %s" % (html_escape(command), description)
    body = blocks(*(blk(icon, html_escape(title), [
        (line(*r[:2]), [line(*x) for x in r[2]]) if len(r) == 3 else line(*r)
        for r in entries]) for icon, title, entries in rows))
    return [reply(frame("Help", body, icon="📖"))]


def cmd_menu(st, args, tg):
    body = blocks(
        blk("🗺️", "Petualangan", ["🗺️ <b>Explore</b> · jelajah dan cari Wisp liar"]),
        blk("🐾", "Wisp &amp; Rumah", ["🐾 <b>Wisp</b> · daftar dan detail Wisp", "🏠 <b>Rumah</b> · istirahat dan upgrade", "🥚 <b>Nest</b> · breed dan telur"]),
        blk("🛒", "Toko &amp; Tas", ["🛒 <b>Toko</b> · beli dan jual", "🎒 <b>Pack</b> · simpan makanan dan Tonic", "⚒️ <b>Workbench</b> · gabung bahan"]),
        blk("👤", "Tamer", ["👤 <b>Profil</b> · data dan badge Tamer", "📋 <b>Quest</b> · tugas harian"]))
    return [reply(frame("Menu", body, "💡 Tips: semua perintah juga bisa diketik, misalnya <b>explore meadow</b>.", icon="🧭"),
                  main_menu_kb())]

def cmd_profile(st, args, tg):
    return [reply(profile_view(st))]

BAG_ICONS = {1: ("⚔️", "Battle"), 2: ("🐾", "Wisp"), 3: ("🧑", "Player"), 4: ("🪵", "Bahan")}  # v1.11: Bag 5 dihapus, diganti perintah equipment
BAG4_FIXED = [("🪵", "Kayu", "kayu"), ("🌿", "Herbal", "herbal"), ("🥩", "Wildhide", "bahanmentah"),
              ("🪨", "Batu", "batu"), ("✨", "Essence", "essence"), ("🔥", "Starflare", "starflare")]

def cmd_bag(st, args, tg):
    TIPS_ALL = ("💡 Tips: lihat isi dengan <b>bag 1</b>, lihat equipment dengan <b>equipment</b>, "
                "simpan makanan Wisp dan Tonic ke Pack dengan <b>pack add &lt;item&gt; &lt;jumlah&gt;</b>.")
    if not args:
        counts = {1: 0, 2: 0, 3: 0, 4: 0, 5: 0}
        for k, n in st["bag"].items():
            counts[bag_cat(k)] += n
        rows = []
        for i in range(1, 5):
            ic, nm_ = BAG_ICONS[i]
            val = ("%d item" % counts[i]) if counts[i] > 0 else "kosong"
            rows.append("%s Bag %d · %s: %s" % (ic, i, nm_, val))
        return [reply(frame("Bag", blk("🎒", "Isi tas", rows), TIPS_ALL, icon="🎒"))]
    try:
        n = int(args[0])
    except ValueError:
        n = -1
    if n not in BAG_ICONS:
        return [reply(rej("Nomor bag tidak dikenal", tips="💡 Tips: pilih bag 1 sampai 4, misal <b>bag 1</b>."))]
    title = "Bag %d %s" % (n, BAG_ICONS[n][1])
    group = {1: "Orb &amp; Tonic", 2: "Makanan &amp; Perawatan", 3: "Bekal &amp; Perlengkapan", 4: "Bahan"}[n]
    ic = BAG_ICONS[n][0]
    items = [(k, v) for k, v in st["bag"].items() if bag_cat(k) == n and v > 0]
    if n == 4:
        bag = st["bag"]
        rows = ["%s ×%d" % (entity_name(i_, nm_), bag.get(k, 0)) for i_, nm_, k in BAG4_FIXED if bag.get(k, 0) > 0]
        for kk, (kn, ke, kr, kp) in KHAS.items():
            if bag.get(kk, 0) > 0:
                rows.append("%s ×%d" % (entity_name(ke, kn), bag[kk]))
        pure = sum(bag.get(k, 0) for k in PURE_NAMES)
        if pure > 0:
            rows.append("💠 Pure: %d" % pure)
        extra = [(k, v) for k, v in items if k in BUNDLES]
        rows += ["📦 <b>%s</b>: %d" % (item_label(k), v) for k, v in sorted(extra)]
        tips = "💡 Tips: cari bahan lewat <b>explore &lt;lokasi&gt;</b>, lalu cek lagi dengan <b>bag</b>."
    else:
        rows = ["%s ×%d" % (entity_name(bag_icon(k), item_label(k)), v) for k, v in sorted(items, key=lambda kv: bag_order(kv[0]))]
        tips = {1: "💡 Tips: simpan makanan pemulih ke Pack dengan <b>pack add &lt;item&gt; &lt;jumlah&gt;</b>.",
                2: "💡 Tips: simpan makanan Wisp ke Pack dengan <b>pack add &lt;item&gt; &lt;jumlah&gt;</b>, atau beri ke Wisp dengan <b>give &lt;id&gt; &lt;item&gt;</b>.",
                3: "💡 Tips: pakai item dengan <b>use &lt;item&gt;</b>."}[n]
    if not rows:
        rows = ["Masih kosong."]
        if n == 4:
            pass
    return [reply(frame(title, blk(ic, group, rows), tips, icon=ic))]

def bag_icon(k):
    if k in ORBS:
        return "🔮"
    if k in TONICS:
        return TONICS[k][3]
    if k in LEGACY_TONIC_LABELS:
        return LEGACY_TONIC_LABELS[k][1]
    if k in WISP_FOOD:
        return WISP_FOOD[k][2]
    if k in CARE:
        return "🧸"
    if k in PLAYER_FOOD:
        return PLAYER_FOOD[k][3]
    if k in SPECIAL:
        return "🧭"
    if k in FURNITURE:
        return "🪑"
    if k.startswith("huedrop"):
        return "💧"
    if k.split(":")[0] in EQUIP_ALL:
        return "🛡️"
    return "🎒"

def bag_order(k):
    # urutan tetap: sesuai urutan tabel di gamedata, sisanya urut nama
    for gi, table in enumerate((ORBS, TONICS, WISP_FOOD, CARE, PLAYER_FOOD, SPECIAL, FURNITURE, EQUIPMENT)):
        keys = list(table.keys())
        base = k.split(":")[0]
        if base in keys:
            return (gi, keys.index(base), k)
    return (99, 0, k)

def bag_cat(k):
    if k in ORBS or k in TONICS or k in LEGACY_TONIC_LABELS:
        return 1
    if k in WISP_FOOD or k in CARE:
        return 2
    if k in PLAYER_FOOD or k in SPECIAL:
        return 3
    if k in MATERIALS or k in KHAS or k in PURE_NAMES or k in ("starflare",) or k in BUNDLES:
        return 4
    return 5


PACK_TIP = "💡 Tips: lihat isi Pack dengan <b>pack</b>."

def cmd_pack(st, args, tg):
    P = st["pack"]
    if not args:
        rows = []
        for i in range(3):
            if i < P["slots"]:
                it = P["items"][i]
                auto = "⚙️ Auto: nyala ✅" if P["auto"][i] else "⚙️ Auto: mati ❌"
                if it:
                    status = auto if it[0] in WISP_FOOD else "⚙️ Auto tidak berlaku untuk Tonic"
                    rows.append(("<b>[ %d ]</b> %s ×%d" % (i + 1, consumable_name(it[0]), it[1]), [status]))
                else:
                    rows.append(("<b>[ %d ]</b> 📭 Kosong" % (i + 1), [auto]))
            else:
                rows.append("<b>[ %d ]</b> 🔒 Terkunci" % (i + 1))
        return [reply(frame("Pack", blk("🎒", "Isi Pack", rows),
                            "💡 Tips: atur Auto dengan <b>pack auto &lt;slot&gt;</b>, atau ambil item dengan <b>pack take &lt;slot&gt; &lt;jumlah&gt;</b>.", icon="🎒"))]
    sub = args[0]
    if sub == "add" and len(args) >= 2:
        item = item_key(args[1])
        qty = int(args[2]) if len(args) > 2 and args[2].isdigit() else 1
        qty = min(20, qty)
        if item in MATERIALS or item in KHAS or item in PURE_NAMES or item == "starflare" or item in BUNDLES:
            return [reply(rej("Bahan tidak bisa masuk Pack", ["💰 Jual dengan <b>sell &lt;bahan&gt; &lt;jumlah&gt;</b>"],
                              "💡 Tips: Pack hanya untuk makanan Wisp dan Tonic."))]
        if item not in WISP_FOOD and item not in TONICS:
            return [reply(rej("Item ini tidak bisa masuk Pack", ["🍖 Hanya makanan Wisp dan Tonic"],
                              "💡 Tips: contoh <b>pack add bite 2</b>."))]
        have = st["bag"].get(item, 0)
        if have <= 0:
            return [reply(reject_styled("%s tidak ada di tas" % consumable_name(item),
                                        tips="💡 Tips: cek isi tas dengan <b>bag</b>."))]
        qty = min(qty, have)
        left = qty
        for i in range(P["slots"]):
            it = P["items"][i]
            if it and it[0] == item and it[1] < 20 and left > 0:
                add = min(20 - it[1], left)
                P["items"][i] = (item, it[1] + add)
                left -= add
        for i in range(P["slots"]):
            if P["items"][i] is None and left > 0:
                add = min(20, left)
                P["items"][i] = (item, add)
                left -= add
        moved = qty - left
        bag_take(st, item, moved)
        rows = ["%s ×%d" % (consumable_name(item), moved)]
        if left:
            rows.append(("🎒 Sisa di Bag:", ["🧪 x%d (Pack penuh)" % left]))
        return [reply(frame("Pack", blk("✅", "Masuk Pack", rows), PACK_TIP, icon="🎒"))]
    if sub == "take" and len(args) >= 2:
        slot = int(args[1]) if args[1].isdigit() else 0
        qty = int(args[2]) if len(args) > 2 and args[2].isdigit() else 999
        if not (1 <= slot <= P["slots"]):
            return [reply(rej("Slot Pack tidak ada", tips="💡 Tips: slot Pack 1 sampai 3, lihat dengan <b>pack</b>."))]
        it = P["items"][slot - 1]
        if not it:
            return [reply(rej("Slot itu kosong", tips="💡 Tips: isi dulu dengan <b>pack add &lt;item&gt; &lt;jumlah&gt;</b>."))]
        take = min(qty, it[1])
        if take >= it[1]:
            P["items"][slot - 1] = None
        else:
            P["items"][slot - 1] = (it[0], it[1] - take)
        bag_add(st, it[0], take)
        return [reply(frame("Pack", blk("✅", "Kembali ke Bag", ["%s ×%d" % (consumable_name(it[0]), take)]), PACK_TIP, icon="🎒"))]
    if sub == "auto" and len(args) >= 2 and args[1].isdigit():
        slot = int(args[1])
        if 1 <= slot <= P["slots"]:
            item = P["items"][slot - 1]
            if item and item[0] not in WISP_FOOD:
                return [reply(reject_styled("Auto Pack hanya untuk makanan pemulih HP",
                                            tips="💡 Tips: ambil Tonic dengan <b>pack take %d 1</b>." % slot,
                                            rows=["%s tetap di Pack." % consumable_name(item[0])]))]
            P["auto"][slot - 1] = not P["auto"][slot - 1]
            onoff = "nyala ✅" if P["auto"][slot - 1] else "mati ❌"
            return [reply(frame("Pack", blk("✅", "Auto-pakai diatur", ["<b>[ %d ]</b> ⚙️ Auto: %s" % (slot, onoff)]), PACK_TIP, icon="🎒"))]
    return [reply(rej("Format Pack tidak dikenal", ["➕ <b>pack add &lt;item&gt; &lt;jumlah&gt;</b>", "➖ <b>pack take &lt;slot&gt; &lt;jumlah&gt;</b>"], PACK_TIP))]

WISP_PAGE_SIZE = 10


def cmd_wisp(st, args, tg):
    collection = sorted(st["wisps"].values(), key=lambda w: w["id"])
    pages = max(1, (len(collection) + WISP_PAGE_SIZE - 1) // WISP_PAGE_SIZE)
    page = 1
    if args:
        if len(args) != 1 or not args[0].isascii() or not args[0].isdecimal():
            return [reply(rej("Format: wisp <halaman>", tips="💡 Tips: contoh <b>wisp 1</b>."))]
        try:
            page = int(args[0])
        except ValueError:
            page = 0
    if not 1 <= page <= pages:
        return [reply(rej("Halaman Wisp tidak tersedia", ["📄 Halaman: 1–%d" % pages],
                          "💡 Tips: buka halaman pertama dengan <b>wisp 1</b>."))]
    start = (page - 1) * WISP_PAGE_SIZE
    rows = []
    for w in collection[start:start + WISP_PAGE_SIZE]:
        _, _, _, rar = dex_of(w)
        slot = "Tim: slot %d" % (st["team"].index(w["id"]) + 1) if w["id"] in st["team"] else "-"
        shiny = " ✨" if w.get("shiny") else ""
        elems = " / ".join(element_name(e) for e in wisp_base_elems(w))
        rows.append(("%s · %s%s · <b>#%d</b>" % (wisp_name(w), rarity_icon(rar), shiny, w["id"]),
                     ["Lv%d · %s · %s" % (w["lv"], elems, slot)]))
    nav = []
    if page > 1:
        nav.append(("‹ Sebelumnya", "cmd:wisp %d" % (page - 1)))
    if page < pages:
        nav.append(("Berikutnya ›", "cmd:wisp %d" % (page + 1)))
    rows = rows or ["Belum ada Wisp."]
    body = blk("🐾", "Daftar Wisp", [
        "📄 Halaman %d/%d · %d/%d Wisp" % (page, pages, len(collection), MAX_WISPS),
        *rows,
    ])
    tips = ("💡 Tips: lihat detail dengan <b>wispinfo &lt;id&gt;</b>." if collection else
            "💡 Tips: pilih starter dulu, atau <b>explore meadow</b>.")
    return [reply(frame("Wisp", body, tips, icon="🐾"), [nav] if nav else None)]


def cmd_wispinfo(st, args, tg):
    if len(args) != 1 or not args[0].isascii() or not args[0].isdecimal():
        return [reply(rej("Format: wispinfo <id>", tips="💡 Tips: lihat ID di daftar <b>wisp</b>."))]
    w = wisp_of(st, args[0])
    if not w:
        return [reply(rej("Wisp #%s tidak ada" % args[0], tips="💡 Tips: lihat daftar Wisp dengan <b>wisp</b>."))]
    _, _, _, rar = dex_of(w)
    hpmax = wisp_maxhp(w)
    atk = wisp_atk(w)
    need = 25 * w["lv"]
    elems = " / ".join(entity_name(ELEM_EMOJI[e], e.capitalize()) for e in wisp_base_elems(w))
    hue = wisp_hue_elem(w)
    if hue:
        elems += " + %s (sementara)" % entity_name(ELEM_EMOJI[hue], hue.capitalize())
    top = [L1 + "%s · %s%s" % (wisp_name(w), RARITY_LABEL[rar].split()[0], " ✨" if w.get("shiny") else ""),
           L2 + "Elemen: %s" % elems,
           L2 + "⭐ Level: %d" % w["lv"],
           L2 + "✨ EXP: %d/%d" % (w["exp"], need),
           L2 + "❤️ HP: %d/%d" % (w["hp"], hpmax),
           L2 + "😊 Mood: %d" % w["mood"],
           L2 + "💞 Affection: %d" % w["aff"]]
    stats = blk("⚔️", "Battle Stats", ["⚔️ ATK: %d" % atk, "💥 Crit: 10%"])
    equips = [(slot, w.get("equip", {}).get(slot)) for slot in EQUIP_SLOTS]
    erows = []
    for slot, item in equips:
        icon = SLOT_EMOJI[slot]
        label = "Glyph" if slot == "sigil" else slot.capitalize()
        if item:
            k, rarity = item["item"], item["rarity"]
            display = LEG_NAMES.get(k, EQUIP_ALL[k][0]) if rarity == "legendary" else EQUIP_ALL[k][0]
            item_icon = "🧶" if k == "woolcollar" else icon
            value = "%s · %s" % (entity_name(item_icon, display), RARITY_LABEL[rarity].split()[0])
        else:
            value = "Kosong"
        erows.append("%s %s: %s" % (icon, label, value))
    tips = ("💡 Tips: lepas equipment dengan <b>unequip %d &lt;slot&gt;</b>." if any(e for _, e in equips)
            else "💡 Tips: beri makan dengan <b>give %d bite</b>.") % w["id"]
    blocks = ["\n".join(top), stats, blk("🛡️", "Equipment", erows if any(e for _, e in equips) else ["Tidak ada equipment."])]
    tonic = active_tonic(w)
    if tonic:
        blocks.append(blk("🧪", "Tonic Aktif", [
            (consumable_name(tonic["item"]), [TONICS[tonic["item"]][4], "⚔️ Sisa: %d battle" % tonic["battles"]])]))
    else:
        blocks.append(blk("🧪", "Tonic Aktif", ["Tidak ada tonic."]))
    return [reply(frame("Wisp #%d" % w["id"], "\n\n".join(blocks), tips, icon="🐾"))]


SYN_TXT = {"ember": ("Ember", "ATK +%d%%", 8, 16), "tide": ("Tide", "HP maks +%d%%", 8, 16),
           "bloom": ("Bloom", "pulih %d%% HP tiap ronde", 2, 4), "dusk": ("Dusk", "Kritis +%d%%", 5, 10),
           "dawn": ("Dawn", "Damage diterima -%d%%", 5, 10)}
SYN_EMOJI = {"ember": "🔥", "tide": "🌊", "bloom": "💚", "dusk": "🌙", "dawn": "☀️"}

def team_synergy_rows(st):
    counts = {}
    for wid in st["team"]:
        w = wisp_of(st, wid) if wid else None
        if w:
            for el in wisp_elem(w):
                counts[el] = counts.get(el, 0) + 1
    out = []
    for el in ("ember", "tide", "bloom", "dusk", "dawn"):
        c = counts.get(el, 0)
        if c >= 2:
            nm_, txt, small, big = SYN_TXT[el]
            tier = 2 if c >= 3 else 1
            out.append((element_name(el),
                        ["%s %s" % (SYN_EMOJI[el], (txt % (big if tier == 2 else small))[0].upper() + (txt % (big if tier == 2 else small))[1:])]))
    return out

def cmd_team(st, args, tg):
    if not args:
        rows = []
        for i in range(3):
            w = wisp_of(st, st["team"][i]) if st["team"][i] else None
            if w:
                line = "<b>[ %d ]</b> %s · Lv%d" % (i + 1, nm_id(w), w["lv"])
                rows.append((line, ["⚔️ Wisp aktif"]) if i == 0 else line)
            else:
                rows.append("<b>[ %d ]</b> ➖ Kosong" % (i + 1))
        body = blk("👥", "Tim Wisp", rows)
        syn = team_synergy_rows(st)
        if syn:
            body = blocks(body, blk("✨", "Sinergi aktif", syn))
        return [reply(frame("Tim", body,
                            "💡 Tips: isi slot dengan <b>team 1 12</b> atau kosongkan dengan <b>team 1 off</b>.",
                            icon="👥"))]
    tips = "💡 Tips: gunakan <b>team &lt;slot&gt; &lt;id&gt;</b> atau <b>team &lt;slot&gt; off</b> (slot 1–3)."
    if len(args) != 2 or args[0] not in ("1", "2", "3"):
        return [reply(rej("Format tim tidak valid", tips=tips))]
    slot = int(args[0])
    team = st["team"]
    w = None if args[1] == "off" else wisp_of(st, args[1])
    if w is None and args[1] != "off":
        return [reply(rej("ID Wisp tidak valid", tips=tips))]
    wid = w["id"] if w else 0
    if w and breeding_parent(st, wid):
        return [reply(reject_styled("%s sedang breeding" % wisp_name(w), tips="💡 Tips: cek penetasan telur dengan <b>nest</b>.", rows=["Wisp ini belum bisa dimasukkan ke tim."]))]
    # A valid assignment can recover a legacy rune menu with no active Wisp.
    if battle_active(st) and active_wisp(st) is None:
        st["pending"]["runes"] = None
        st["pending"]["rune"] = None
        st["pending"]["rerolled"] = False
    if battle_active(st) and ((slot == 1 and wid != team[0])
                              or (slot != 1 and wid and wid == team[0])):
        return [reply(rej("Wisp aktif sedang battle", ["Wisp aktif tidak bisa dipindah atau diganti selama Battle."], "💡 Tips: selesaikan Battle atau pilih <b>flee</b> dulu."))]
    if w:
        for i in range(3):
            if team[i] == wid:
                team[i] = 0
    team[slot - 1] = wid
    if w is None:
        return [reply(frame("Tim", blk("✅", "Slot %d dikosongkan" % slot), tips, icon="👥"))]
    return [reply(frame("Tim", blk("✅", "Slot tim diatur", [(nm_id(w), ["📍 Slot %d" % slot])]),
                        "💡 Tips: lihat seluruh tim dengan <b>team</b>.", icon="👥"))]

def release_block(st, w):
    if breeding_parent(st, w["id"]):
        return rej("Wisp sedang breeding", tips="💡 Tips: tunggu Link Egg menetas sebelum melepas induknya.")
    if w["id"] in st["team"]:
        slot = st["team"].index(w["id"]) + 1
        return rej("Wisp di tim harus dikeluarkan dulu", tips="💡 Tips: gunakan <b>team %d off</b>." % slot)
    return None

def cmd_release(st, args, tg):
    if not args:
        return [reply(rej("Format: release <id>", tips="💡 Tips: contoh <b>release 3</b>."))]
    w = wisp_of(st, args[0])
    if not w:
        return [reply(rej("Wisp #%s tidak ada" % args[0], tips="💡 Tips: lihat daftar Wisp dengan <b>wisp</b>."))]
    reason = release_block(st, w)
    if reason:
        return [reply(reason)]
    _n, _e, _el, rar = dex_of(w)
    price = int(SELL_BASE[rar] * mult(w["lv"]) * (3 if w.get("shiny") else 1) * 0.5)
    pending = confirm_action(st, ["release", str(w["id"])], [w["id"], w["lv"], price],
                             "Release", "👋", "pelepasan Wisp ini",
                             ["%s Lv%d" % (nm_id(w), w["lv"]), ("💰 Kamu dapat:", ["💰 %d G" % price])])
    if pending is not None:
        return pending
    add_gold(st, price)
    label = nm_id(w)
    del st["wisps"][str(w["id"])]
    return [reply(frame("Release", blk("👋", "Wisp dilepas", [label, "💰 Hadiah: +%d G" % price]),
                        "💡 Tips: lihat sisa Wisp dengan <b>wisp</b>.", icon="👋"))]


def cmd_daily(st, args, tg):
    t = now()
    wait = st.get("daily_ts", 0) + 20 * 3600 - t
    if wait > 0:
        h = int(wait // 3600)
        m = int((wait % 3600) // 60)
        return [reply(frame("Daily", blk("⏳", "Daily belum siap", ["🕐 Bisa diklaim lagi dalam %d jam %d menit" % (h, m)]),
                            "💡 Tips: sambil menunggu, cek quest dengan <b>quest</b>.", icon="🎁"))]
    st["daily_ts"] = t
    add_gold(st, 150)
    return [reply(frame("Daily", blk("🎁", "Hadiah harian diklaim", ["💰 +150 G", "⏳ Klaim berikutnya: 20 jam lagi"]),
                        "💡 Tips: cek quest harian dengan <b>quest</b>.", icon="🎁"))]

QUEST_DESC = {"explore": "Jelajah %d kali", "win": "Menang battle %d kali", "catch": "Tangkap %d Wisp",
              "feed": "Beri makan Wisp %d kali", "gather": "Kumpulkan %d bahan"}

def cmd_quest(st, args, tg):
    if not st["quests"]:
        return [reply(frame("Quest Harian", blk("📋", "Belum ada quest hari ini"), icon="📋"))]
    rows = []
    for q in st["quests"]:
        mark = "✅" if q["done"] else "▫️"
        rows.append(("%s %s" % (mark, QUEST_DESC[q["type"]] % q["need"]),
                     ["📊 Progres: %d/%d" % (min(q["have"], q["need"]), q["need"])]))
    body = blk("📋", "Quest hari ini", rows)
    if st["quests_done"] == len(st["quests"]):
        body = blocks(body, blk("🎉", "Semua quest selesai", ["💰 Bonus +100 G sudah diterima"]))
    return [reply(frame("Quest Harian", body, "💡 Tips: quest direset pukul 00:00 WIB.", icon="📋"))]
