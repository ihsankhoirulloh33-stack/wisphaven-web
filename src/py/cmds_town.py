# Town commands: toko/shops/buy/bazaar/sell/equip/unequip/use/give
import random
from engine import *
from gamedata import *

def shop_open(shop):
    hours = SHOPS[shop][3]
    if hours is None:
        return False
    h = wib().tm_hour
    if hours == (0, 24):
        return True
    return hours[0] <= h < hours[1]

def _hours(k):
    h = SHOPS[k][3]
    if h is None:
        return "Hanya saat Wanderer datang"
    if h == (0, 24):
        return "Buka 24 jam"
    return "%02d:00-%02d:00 WIB" % (h[0], h[1])

def gold_block(st):
    return blk("💰", "Gold", ["%d G" % st["gold"]])

def cmd_toko(st, args, tg):
    rows = []
    for key, (name, kind, icon, hours) in SHOPS.items():
        availability = _hours(key)
        if hours not in (None, (0, 24)):
            availability = ("Buka " if shop_open(key) else "Tutup · Buka ") + availability
        rows.append((entity_name(icon, name), ["%s · %s" % (kind.capitalize() if not kind.startswith("Orb") else kind, availability)]))
    return [reply(frame("Toko", blocks(gold_block(st), blk("🛒", "Daftar toko", rows)),
                        "💡 Tips: lihat katalog dengan <b>hearth</b>.", icon="🛒"))]

# ---------- Katalog dan equipment ----------
SLOT_ORDER = ["collar", "anklet", "sigil", "trinket", "fang"]
SLOT_TITLE = {"collar": "Collar", "anklet": "Anklet", "sigil": "Glyph", "trinket": "Trinket", "fang": "Fang"}
SLOT_ALIAS = {"collar": "collar", "anklet": "anklet", "glyph": "sigil", "sigil": "sigil", "trinket": "trinket", "fang": "fang"}

def shop_icon(key):
    """Ikon katalog mengikuti jenis item."""
    if key == "woolcollar":
        return "🧶"
    if key in WISP_FOOD:
        return WISP_FOOD[key][2]
    if key in PLAYER_FOOD:
        return PLAYER_FOOD[key][3]
    if key in ORBS:
        return "\U0001F52E"
    if key in TONICS:
        return TONICS[key][3]
    if key in LEGACY_TONIC_LABELS:
        return LEGACY_TONIC_LABELS[key][1]
    if key in CARE:
        return "\U0001F9F8"
    if key in FURNITURE:
        return "\U0001FA91"
    if key in ("packslot2", "packslot3"):
        return "\U0001F392"
    if key == "workbench":
        return "\u2692\ufe0f"
    if key in SPECIAL:
        return "\U0001F9ED"
    if key in EQUIPMENT:
        return SLOT_EMOJI.get(EQUIPMENT[key][1], "\U0001F6E1\ufe0f")
    for ic, nm, kk in [("\U0001FAB5", "", "kayu"), ("\U0001F33F", "", "herbal"), ("\U0001F969", "", "bahanmentah"),
                       ("\U0001FAA8", "", "batu"), ("\u2728", "", "essence")]:
        if key == kk:
            return ic
    if key in BUNDLES:
        return "\U0001F4E6"
    return "\u2022"

def closed_view(shop):
    name, _, emoji, hours = SHOPS[shop]
    body = blk("⚠️", "Toko tutup", ["🕐 Buka: %02d:00–%02d:00 WIB" % (hours[0], hours[1])])
    return reply(frame(name, body, icon=emoji))

def equip_effect(key):
    """Teks efek Common, dihitung dari equip_bonuses (nilai di kode, tidak ditulis ulang)."""
    import cmds_world
    slot = EQUIP_ALL[key][1]
    rar = "excl" if key in EXCLUSIVE else ("legendary" if key in LEG_SIGIL else "common")
    w = {"dex": 2, "lv": 1, "equip": {slot: {"item": key, "rarity": rar}}, "elem2": ""}
    def n(x):
        return ("%g" % abs(x))
    order = [("hp_pct", "HP"), ("atk_pct", "ATK"), ("crit_pct", "kritis"), ("regen_pct", "pulih")]
    if key == "moonlighttrinket":
        order = [("crit_pct", "kritis"), ("hp_pct", "HP"), ("atk_pct", "ATK"), ("regen_pct", "pulih")]
    def fmt(b):
        parts = []
        for k, label in order:
            if b[k]:
                if k == "crit_pct":
                    parts.append("Crit +%s poin persentase" % n(b[k]))
                elif k == "regen_pct":
                    parts.append("Pulih %s%% HP tiap ronde" % n(b[k]))
                else:
                    parts.append("%s %s%s%%" % ("HP maks" if k == "hp_pct" else label, "+" if b[k] > 0 else "-", n(b[k])))
        if b["dr_pct"]:
            parts.append("Damage Reduction +%s%%" % n(b["dr_pct"]))
        if b["first"]:
            parts.append("menyerang lebih dulu")
        return ", ".join(parts)
    orig = cmds_world.wisp_elem
    try:
        cmds_world.wisp_elem = lambda ww: []
        b0 = cmds_world.equip_bonuses(w)
        if key in LEG_SIGIL:
            el = LEG_SIGIL[key][2]
            cmds_world.wisp_elem = lambda ww: [el]
            b1 = cmds_world.equip_bonuses(w)
    finally:
        cmds_world.wisp_elem = orig
    if key in LEG_SIGIL:
        return "%s (%s bila Wisp elemen %s)" % (fmt(b0), fmt(b1), el.capitalize())
    if key == "emberfang":
        return "ATK +2% (+4% bila Wisp elemen Ember)"
    return fmt(b0) or "tidak ada efek sendiri (hanya bonus set elemen)"

# ---------- v1.11: equipment eksklusif + perintah equipment ----------
RAR_ORDER = ("common", "uncommon", "rare", "epic", "legendary", "excl")

def equipment_name(base, rarity=None):
    name = LEG_NAMES.get(base, EQUIP_ALL[base][0]) if rarity == "legendary" else EQUIP_ALL[base][0]
    icon = "🧶" if base == "woolcollar" else (EXCLUSIVE[base][3] if base in EXCLUSIVE else ELEM_EMOJI.get(EQUIP_ALL[base][2], SLOT_EMOJI[EQUIP_ALL[base][1]]))
    return entity_name(icon, name)

def owned_equip(st, slot=None):
    """{base: {rarity: jumlah}} dari Bag (hanya yang belum dipasang)."""
    out = {}
    for k, n in st["bag"].items():
        if ":" not in k or n <= 0:
            continue
        base, rar = k.split(":", 1)
        if base in EQUIP_ALL and (slot is None or EQUIP_ALL[base][1] == slot):
            out.setdefault(base, {})[rar] = n
    return out

def wearers_of(st, key):
    slot = EQUIP_ALL[key][1]
    return sorted(int(w["id"]) for w in st["wisps"].values()
                  if (w.get("equip") or {}).get(slot) and w["equip"][slot].get("item") == key)

def owned_label(rars):
    return " · ".join("%s ×%d" % (rarity_icon(r), rars[r]) for r in RAR_ORDER if rars and r in rars)

def equipment_summary(st):
    own = owned_equip(st)
    groups = []
    slots = []
    for slot in SLOT_ORDER:
        rows = []
        for key, (_, item_slot, _) in EQUIP_ALL.items():
            if item_slot == slot and key in own:
                for r in RAR_ORDER:
                    if r in own[key]:
                        rows.append("%s · %s ×%d" % (equipment_name(key, r), rarity_icon(r), own[key][r]))
        if rows:
            slots.append(slot)
            groups.append(blk(SLOT_EMOJI[slot], SLOT_TITLE[slot], rows))
    if not groups:
        return reply(frame("Equipment", blk("🛡️", "Tidak ada equipment di Bag."),
                           "💡 Tips: lihat katalog dengan <b>armory</b>.", icon="🛡️"))
    slot = "glyph" if slots[0] == "sigil" else slots[0]
    return reply(frame("Equipment", blocks(*groups),
                       "💡 Tips: lihat detail dengan <b>equipment %s</b>." % slot, icon="🛡️"))

def equipment_slot_view(st, slot):
    own = owned_equip(st, slot)
    keys = [k for k in EQUIP_ALL if EQUIP_ALL[k][1] == slot and (k in own or wearers_of(st, k))]
    title = "Equipment: %s" % SLOT_TITLE[slot]
    if not keys:
        return reply(frame(title, blk("🛡️", "Belum ada equipment di slot ini"),
                           "💡 Tips: lihat katalog dengan <b>armory %s</b>." % SLOT_TITLE[slot].lower(), icon="🛡️"))
    out = []
    for key in keys:
        _, _, el = EQUIP_ALL[key]
        label = equipment_name(key)
        if el:
            label += " · " + element_name(el)
        worn = [wisp_of(st, wid) for wid in wearers_of(st, key)]
        rows = ["✨ Efek%s: %s" % ("" if key in EXCLUSIVE or key in LEG_SIGIL else " ⚪", equip_effect(key)),
                "🎒 Di Bag: %s" % (owned_label(own.get(key)) or "-")]
        rows.append(("🐾 Terpasang", [nm_id(w) for w in worn if w]) if worn else "🐾 Belum terpasang")
        if key in EXCLUSIVE:
            rows.append("💞 " + html_escape(EXCLUSIVE[key][4]))
        out.append(blk(None, label, rows, styled_title=True))
    pick = next((key for key in keys if key in own), None)
    tips = "💡 Tips: pasang dengan <b>equip &lt;id&gt; %s</b>." % pick if pick else None
    return reply(frame(title, blocks(*out), tips, icon="🛡️"))

def cmd_equipment(st, args, tg):
    if not args:
        return [equipment_summary(st)]
    slot = SLOT_ALIAS.get(args[0])
    if slot is None:
        return [reply(rej("Slot tidak dikenal", tips="\U0001F4A1 Tips: pilih <b>collar</b>, <b>anklet</b>, <b>glyph</b>, <b>trinket</b>, atau <b>fang</b>."))]
    return [equipment_slot_view(st, slot)]

def armory_prices():
    return blk("🏷️", "Harga per kelangkaan", [
        " · ".join("%s %d G" % (rarity_icon(r), price) for r, price in EQUIP_PRICE.items())])

def armory_main(st):
    body = blocks(gold_block(st), armory_prices(), blk("🛡️", "Pilih slot equipment", [
        entity_name(SLOT_EMOJI[slot], SLOT_TITLE[slot]) for slot in SLOT_ORDER]))
    return reply(frame("Armory", body, "💡 Tips: lihat katalog Collar dengan <b>armory collar</b>.", icon="🛡️"))

def armory_slot_view(st, slot):
    own = owned_equip(st, slot)
    entries, exclusive = [], []
    for key, (_, item_slot, el) in EQUIP_ALL.items():
        if item_slot != slot:
            continue
        wearers = wearers_of(st, key)
        if key not in EQUIPMENT and (key not in EXCLUSIVE or not (key in own or wearers)):
            continue
        label = equipment_name(key) + (" · " + element_name(el) if el else "")
        detail = [equip_effect(key)]
        if key in own:
            detail.append("🎒 Di Bag: " + owned_label(own[key]))
        if wearers:
            detail.append("🐾 Terpasang: " + ", ".join("#%d" % wid for wid in wearers))
        if key in EXCLUSIVE:
            detail.append("💞 Eksklusif, tidak dijual")
            exclusive.append((label, detail))
        else:
            entries.append((label, detail))
    body = blocks(gold_block(st), armory_prices(), blk(SLOT_EMOJI[slot], SLOT_TITLE[slot], entries),
                  blk("💞", "Eksklusif", exclusive) if exclusive else None,
                  blk("✨", "Catatan efek", ["Angka di atas untuk ⚪. Efek meningkat sesuai kelangkaan."]))
    key = next(key for key, (_, sl, _) in EQUIPMENT.items() if sl == slot)
    return reply(frame("Armory: %s" % SLOT_TITLE[slot], body,
                       "💡 Tips: contoh beli dengan <b>armory buy %s rare</b>." % typed_name(key), icon="🛡️"))

def forge_body(st):
    stock = shop_stock("forge")
    desc = {k: d for k, p, d in stock}
    price = {k: p for k, p, d in stock}
    groups = [("\U0001F52E", "Orb", [k for k, p, d in stock if k in ORBS]),
              ("\U0001F9F8", "Perawatan", [k for k, p, d in stock if k in CARE]),
              ("\U0001FA91", "Perabot", [k for k, p, d in stock if k in FURNITURE]),
              ("\u2699\ufe0f", "Upgrade", [k for k, p, d in stock if k not in ORBS and k not in CARE and k not in FURNITURE])]
    out = [gold_block(st)]
    for gem, gname, keys in groups:
        rows = []
        if gname == "Orb":
            elem = [k for k in keys if ORBS[k][3]]
            same = len(elem) > 1 and len({(price[k], desc[k]) for k in elem}) == 1
            for k in keys:
                if same and k in elem:
                    continue
                rows.append(("%s · %d G" % (game_item(k, shop_icon(k)), price[k]), ["\u2728 " + desc[k]]))
            if same:
                names = " / ".join("%s <b>%s</b>" % (ELEM_EMOJI[ORBS[k][3]], ORBS[k][3].capitalize()) for k in elem)
                rows.append(("\U0001F52E Orb elemen (%s): %d G" % (names, price[elem[0]]), ["\u2728 " + desc[elem[0]]]))
        else:
            for k in keys:
                details = ["\u2728 " + desc[k]]
                if k == "workbench":
                    details.extend(matlines(WORKBENCH_MATS))
                rows.append(("%s · %d G" % (game_item(k, shop_icon(k)), price[k]), details))
        out.append(blk(gem, gname, rows))
    return blocks(*out)

def shop_view(st, shop):
    name, desc, emoji, hours = SHOPS[shop]
    if shop == "bazaar":
        return bazaar_view(st)
    if not shop_open(shop):
        return closed_view(shop)
    if shop == "armory":
        return armory_main(st)
    if shop == "forge":
        tips = ("\U0001F4A1 Tips: beli dengan <b>forge buy clayorb 1</b>, slot Pack dan Workbench dengan <b>forge buy packslot2</b> "
                "atau <b>forge buy workbench</b>, maksimal 20 sekali beli.")
        return reply(frame(name, forge_body(st), tips, icon=emoji))
    stock = shop_stock(shop)
    rows = [("%s · %d G" % (game_item(key, shop_icon(key)), price),
             ["+%d%% HP" % WISP_FOOD_EFFECT[key][0] if shop == "hearth"
              else "⚡ Stamina +%d" % PLAYER_FOOD[key][2] if shop == "tavern" else d])
            for key, price, d in stock]
    if shop == "brew":
        rows.append("⏳ Berlaku untuk %d battle berikutnya. Satu efek aktif per Wisp." % TONIC_BATTLES)
    body = blocks(gold_block(st), blk(emoji, desc[0].upper() + desc[1:], rows))
    sample = "guardtonic" if shop == "brew" else typed_name(stock[0][0])
    tips = ("💡 Tips: beli satu <b>Bite</b> dengan <b>hearth buy bite 1</b>." if shop == "hearth"
            else "💡 Tips: beli dengan <b>%s buy %s 1</b>." % (shop, sample))
    return reply(frame(name, body, tips, icon=emoji))

def cmd_shop(st, args, tg, shop):
    if args and args[0] == "buy":
        return do_buy(st, shop, args[1:])
    if shop == "armory" and args and args[0] == "repair":
        return do_repair(st, args[1:])
    if shop == "armory" and args:
        slot = SLOT_ALIAS.get(args[0])
        if slot is None:
            return [reply(rej("Slot tidak dikenal", tips="\U0001F4A1 Tips: pilih <b>collar</b>, <b>anklet</b>, <b>glyph</b>, <b>trinket</b>, atau <b>fang</b>."))]
        if not shop_open("armory"):
            return [closed_view("armory")]
        return [armory_slot_view(st, slot)]
    return [shop_view(st, shop)]

GT = "💡 Tips: ambil hadiah dengan <b>daily</b>, atau cari gold lewat <b>explore &lt;lokasi&gt;</b>."

def _buy_ok(name, emoji, item_row, total, tips):
    return [reply(frame(name, blk("✅", "Pembelian berhasil", [item_row, "💰 Total: %d G" % total]), tips, icon=emoji))]

def do_buy(st, shop, args):
    if shop == "bazaar":
        return bazaar_buy(st, args)
    name, _d, emoji, hours = SHOPS[shop]
    if not shop_open(shop):
        return [reply(rej("Toko tutup", ["🕐 Buka: %02d:00–%02d:00 WIB" % (hours[0], hours[1])],
                          "💡 Tips: coba lagi saat toko buka."))]
    if not args:
        ex = "woolcollar" if shop == "armory" else typed_name(shop_stock(shop)[0][0])
        return [reply(rej("Format: %s buy <item> <jumlah>" % shop, tips="💡 Tips: contoh <b>%s buy %s 3</b>." % (shop, ex)))]
    item = item_key(args[0])
    qty = int(args[1]) if len(args) > 1 and args[1].isdigit() else 1
    rarity = args[1] if len(args) > 1 and args[1] in EQUIP_PRICE else (args[2] if len(args) > 2 and args[2] in EQUIP_PRICE else "common")
    qty = max(1, min(20, qty))
    if shop == "forge" and item in ("packslot2", "packslot3"):
        slotn = 2 if item == "packslot2" else 3
        if st["pack"]["slots"] >= slotn:
            return [reply(rej("Slot itu sudah terbuka", tips="💡 Tips: lihat Pack dengan <b>pack</b>."))]
        price = 800 if slotn == 2 else 2000
        if st["gold"] < price:
            return [reply(rej("Gold kurang", money_rows(price, st["gold"]), GT))]
        pending = confirm_action(
            st, ["forge", "buy", item], [st["pack"]["slots"], slotn, price],
            "Forge", "🔨", "pembukaan slot Pack ke-%d" % slotn,
            [game_item(item, shop_icon(item)), "💰 Biaya: %d G" % price],
        )
        if pending is not None:
            return pending
        add_gold(st, -price)
        st["pack"]["slots"] = slotn
        return [reply(frame("Forge", blk("✅", "Slot Pack ke-%d terbuka" % slotn, ["💰 Total: %d G" % price]),
                            "💡 Tips: lihat Pack dengan <b>pack</b>.", icon="🔨"))]
    if shop == "forge" and item == "workbench":
        if st["workbench"]:
            return [reply(rej("Kamu sudah punya Workbench", tips="💡 Tips: coba <b>workbench</b>."))]
        if st["gold"] < WORKBENCH_COST:
            return [reply(rej("Gold kurang", money_rows(WORKBENCH_COST, st["gold"]), GT))]
        missing = {m: n - st["bag"].get(m, 0) for m, n in WORKBENCH_MATS.items() if st["bag"].get(m, 0) < n}
        if missing:
            return [reply(rej("Bahan kurang", [("📦 Masih kurang:", matlines(missing))],
                              "💡 Tips: cari bahan lewat <b>explore &lt;lokasi&gt;</b>."))]
        pending = confirm_action(
            st, ["forge", "buy", item], [WORKBENCH_COST, WORKBENCH_MATS],
            "Forge", "🔨", "pembuatan Workbench",
            [game_item(item, shop_icon(item)), "💰 Biaya: %d G" % WORKBENCH_COST,
             ("📦 Bahan:", matlines(WORKBENCH_MATS))],
        )
        if pending is not None:
            return pending
        add_gold(st, -WORKBENCH_COST)
        for m, n in WORKBENCH_MATS.items():
            bag_take(st, m, n)
        st["workbench"] = True
        return [reply(frame("Forge", blk("✅", "Workbench terpasang", ["💰 Total: %d G" % WORKBENCH_COST, ("📦 Bahan terpakai:", matlines(WORKBENCH_MATS))]),
                            "💡 Tips: gabungkan bahan dengan <b>mix &lt;bahan1&gt; &lt;bahan2&gt; ...</b>.", icon="🔨"))]
    stock = {k: p for k, p, _d in shop_stock(shop)} if shop != "armory" else None
    if shop == "armory":
        if item not in EQUIPMENT:
            return [reply(rej("%s tidak dijual di Armory" % item, tips="💡 Tips: lihat item dengan <b>armory</b>."))]
        price = EQUIP_PRICE[rarity] * qty
    else:
        if item not in stock:
            return [reply(reject_styled("Item tidak dijual di %s" % entity_name(emoji, name),
                                        tips="💡 Tips: lihat item toko dengan <b>%s</b>." % shop))]
        price = stock[item] * qty
    if item in FURNITURE:
        if item in st["house"]["furniture"]:
            return [reply(rej("Perabot sudah ada di rumahmu", ["🪑 Satu per jenis"], "💡 Tips: lihat perabot dengan <b>rumah</b>."))]
        if qty != 1:
            return [reply(rej("Perabot hanya bisa dibeli satu per jenis", tips="💡 Tips: beli dengan <b>%s buy %s 1</b>." % (shop, item)))]
    if st["gold"] < price:
        return [reply(rej("Gold kurang", money_rows(price, st["gold"]), GT))]
    add_gold(st, -price)
    if shop == "armory":
        bag_add(st, item + ":" + rarity, qty)
        return _buy_ok(name, emoji, "%s · %s ×%d" % (equipment_name(item, rarity), rarity_icon(rarity), qty), price,
                       "💡 Tips: pasang dengan <b>equip &lt;id&gt; %s</b>." % item)
    if item in FURNITURE:
        st["house"]["furniture"].append(item)
        return [reply(frame(name, blk("✅", "Perabot terpasang", ["🪑 <b>%s</b>" % item_label(item), "💰 Total: %d G" % price]),
                            "💡 Tips: lihat perabot rumah dengan <b>rumah</b>.", icon=emoji))]
    bag_add(st, item, qty)
    return _buy_ok(name, emoji, "%s ×%d" % (consumable_name(item, shop_icon(item)), qty), price,
                   "💡 Tips: lihat isi tas dengan <b>bag</b>.")

def do_repair(st, args):
    # This version has no repairable crafting tools. Legacy commands never charge gold.
    return [reply(rej("Tidak ada alat crafting yang bisa di-repair",
                      ["🛠️ Repair hanya untuk alat crafting.",
                       "🛡️ Equipment Wisp tidak bisa rusak atau di-repair."]))]

def cmd_notif(st, args, tg):
    if len(args) != 2 or args[0] not in ("on", "off") or args[1] != "bazaar":
        return [reply(rej("Format: notif <on/off> bazaar", tips="💡 Tips: contoh <b>notif on bazaar</b>."))]
    st["wanderer_notify"] = args[0] == "on"
    status = "Aktif" if st.get("wanderer_notify") else "Nonaktif"
    body = blk("🔔", "Notifikasi Wanderer", ["Status: %s" % status])
    tip = ("💡 Tips: matikan dengan <b>notif off bazaar</b>." if st.get("wanderer_notify")
           else "💡 Tips: aktifkan dengan <b>notif on bazaar</b>.")
    return [reply(frame("Bazaar", body, tip, icon="🎪"))]


def bazaar_view(st):
    stock = bazaar_stock(st)
    if stock is None:
        body = blk("⛔", "Wanderer belum datang", [("🎪 Jadwal:", ["🕐 Muncul 5-8 kali sehari", "⏱️ Tiap kedatangan hanya 5 menit"])])
        return reply(frame("Bazaar", body, "💡 Tips: aktifkan kabar kedatangan dengan <b>notif on bazaar</b>.", icon="🎪"))
    rows = []
    for sx in stock:
        item = sx["item"]
        price = bazaar_price(item)
        bought = st["bazaar_limits"].get(item, 0)
        limit = BAZAAR_LIMIT[sx["stock_rarity"]]
        lbl = item_label(item + ":rare") if item in EQUIPMENT else item_label(item)
        detail = ["🛒 Sisa beli hari ini: %d/%d" % (max(0, limit - bought), limit)]
        if item in WISP_FOOD:
            detail.insert(0, "✨ Pulihkan %d%% HP maks" % WISP_FOOD_EFFECT[item][0])
        elif item in TONICS:
            detail.insert(0, "✨ %s · %d battle" % (TONICS[item][4], TONIC_BATTLES))
        rows.append(("%s · %d G" % (entity_name(shop_icon(item), lbl), price), detail))
    body = blocks(gold_block(st), blk("🎪", "Stok Wanderer", rows))
    tips = "💡 Tips: beli dengan <b>bazaar buy %s 2</b>, batas beli reset 00:00 WIB." % typed_name(stock[0]["item"])
    return reply(frame("Bazaar", body, tips, icon="🎪"))

def bazaar_buy(st, args):
    BT = "💡 Tips: lihat stok dengan <b>bazaar</b>."
    stock = bazaar_stock(st)
    if stock is None:
        return [reply(frame("Bazaar", blk("⚠️", "Wanderer belum datang", ["🎪 Stok hanya tersedia saat Wanderer hadir."]), icon="🎪"))]
    if not args:
        return [reply(rej("Format: bazaar buy <item> <jumlah>", tips="💡 Tips: contoh <b>bazaar buy bite 2</b>."))]
    item = item_key(args[0])
    qty = int(args[1]) if len(args) > 1 and args[1].isdigit() else 1
    entry = next((sx for sx in stock if sx["item"] == item), None)
    if not entry:
        return [reply(reject_styled("%s tidak ada di stok saat ini" % game_item(item), tips=BT))]
    limit = BAZAAR_LIMIT[entry["stock_rarity"]]
    bought = st["bazaar_limits"].get(item, 0)
    if bought + qty > limit:
        return [reply(rej("Batas beli tercapai", [("%s · sudah beli %d/%d hari ini" % (game_item(item), bought, limit), ["Reset 00:00 WIB"])], BT))]
    price = bazaar_price(item) * qty
    if st["gold"] < price:
        return [reply(rej("Gold kurang", money_rows(price, st["gold"]), "💡 Tips: ambil hadiah dengan <b>daily</b>."))]
    add_gold(st, -price)
    st["bazaar_limits"][item] = bought + qty
    if item in BUNDLES:
        _bn, _bp, mat, n = BUNDLES[item]
        bag_add(st, mat, n * qty)
    elif item in EQUIPMENT:
        bag_add(st, item + ":rare", qty)
    else:
        bag_add(st, item, qty)
    lbl = item_label(item + ":rare") if item in EQUIPMENT else item_label(item)
    return [reply(frame("Bazaar", blk("✅", "Pembelian berhasil", ["%s ×%d" % (entity_name(shop_icon(item), lbl), qty), "💰 Total: %d G" % price]),
                        BT, icon="🎪"))]

def cmd_sell(st, args, tg):
    BT = "💡 Tips: lihat bahanmu dengan <b>bag 4</b>."
    if len(args) < 1:
        rows = ["%s <b>%s</b>: %d G" % (MAT_EMOJI[k], MATERIALS[k][0], MATERIALS[k][2]) for k in ("herbal", "bahanmentah", "kayu", "batu", "essence")]
        rows.append("📦 Item khas lokasi: lihat <b>bag 4</b>")
        body = blk("⚠️", "Format: sell &lt;bahan&gt; &lt;jumlah&gt;") + "\n" + blk("💰", "Harga beli NPC", rows)
        return [reply(frame("Jual", body, "💡 Tips: contoh <b>sell kayu 4</b>, tanpa jumlah berarti semua yang kamu punya.", icon="💰"))]
    item = args[0]
    requested = None
    if len(args) > 1:
        if len(args) != 2 or not args[1].isascii() or not args[1].isdecimal():
            return [reply(rej("Jumlah jual tidak valid", ["📦 Masukkan jumlah dalam angka."], BT))]
        try:
            requested = int(args[1])
        except ValueError:
            return [reply(rej("Jumlah jual tidak valid", ["📦 Masukkan jumlah dalam angka."], BT))]
        if requested <= 0:
            return [reply(rej("Jumlah jual tidak valid", ["📦 Jumlah minimal 1."], BT))]
    if item not in MATERIALS and item not in KHAS:
        return [reply(rej("Bukan bahan yang dibeli NPC",
                          ["📦 NPC hanya membeli bahan (kayu, herbal, wildhide, batu, essence) dan item khas lokasi"], BT))]
    have = st["bag"].get(item, 0)
    qty = have if requested is None else min(requested, have)
    if qty <= 0:
        return [reply(reject_styled("%s tidak ada di Bag" % game_item(item), tips=BT))]
    g = (MATERIALS[item][2] if item in MATERIALS else KHAS[item][3]) * qty
    ic = MAT_EMOJI.get(item) or (KHAS[item][1] if item in KHAS else "📦")
    if qty == have or confirmation_pending_execution():
        action = ["sell", item] if requested is None else ["sell", item, args[1]]
        pending = confirm_action(
            st, action, [item, qty, g], "Jual", "💰", "penjualan bahan ini",
            ["%s ×%d" % (game_item(item, ic), qty), "💰 Diterima: +%d G" % g],
        )
        if pending is not None:
            return pending
    bag_take(st, item, qty)
    add_gold(st, g)
    return [reply(frame("Jual", blk("✅", "Penjualan berhasil", ["%s ×%d" % (game_item(item, ic), qty), "💰 Diterima: +%d G" % g]),
                        "💡 Tips: lihat sisa bahan dengan <b>bag 4</b>.", icon="💰"))]

def cmd_equip(st, args, tg):
    if len(args) < 2:
        return [reply(rej("Format: equip <id wisp> <item>", tips="💡 Tips: contoh <b>equip 3 woolcollar</b>."))]
    w = wisp_of(st, args[0])
    if not w:
        return [reply(rej("Wisp #%s tidak ada" % args[0], tips="💡 Tips: lihat daftar Wisp dengan <b>wisp</b>."))]
    item = args[1]
    rarity = args[2] if len(args) > 2 and args[2] in EQUIP_PRICE else None
    if item not in EQUIP_ALL:
        return [reply(rej("Equipment tidak dikenal", tips="💡 Tips: lihat equipment di tasmu dengan <b>equipment</b>."))]
    found = None
    for k in list(st["bag"].keys()):
        if k.startswith(item + ":") and st["bag"][k] > 0:
            if rarity is None or k == item + ":" + rarity:
                found = k
                break
    if not found:
        return [reply(reject_styled("%s tidak ada di Bag" % game_item(item),
                          tips="💡 Tips: Beli di <b>armory</b> atau craft di Workbench."))]
    rar = found.split(":")[1]
    slot = EQUIP_ALL[item][1]
    if slot in w["equip"] and w["equip"][slot]:
        old = w["equip"][slot]
        bag_add(st, old["item"] + ":" + old["rarity"], 1)
    w["equip"][slot] = {"item": item, "rarity": rar}
    bag_take(st, found, 1)
    body = blk("✅", "Equipment terpasang", [(nm_id(w), ["%s · %s" % (equipment_name(item, rar), rarity_icon(rar))])])
    return [reply(frame("Equip", body, "💡 Tips: lihat equipment Wisp dengan <b>wispinfo %d</b>, atau lepas dengan <b>unequip %d %s</b>." % (w["id"], w["id"], slot), icon="🛡️"))]

def cmd_unequip(st, args, tg):
    if len(args) < 2:
        return [reply(rej("Format: unequip <id wisp> <slot>", tips="💡 Tips: contoh <b>unequip 3 collar</b>."))]
    w = wisp_of(st, args[0])
    if not w:
        return [reply(rej("Wisp #%s tidak ada" % args[0], tips="💡 Tips: lihat daftar Wisp dengan <b>wisp</b>."))]
    slot = args[1]
    e = w.get("equip", {}).get(slot)
    if not e:
        return [reply(rej("Slot %s kosong" % SLOT_TITLE.get(slot, slot), tips="💡 Tips: lihat equipment Wisp dengan <b>wispinfo %d</b>." % w["id"]))]
    bag_add(st, e["item"] + ":" + e["rarity"], 1)
    w["equip"][slot] = None
    body = blk("✅", "Equipment dilepas", [(nm_id(w), ["%s · %s" %
                (equipment_name(e["item"], e["rarity"]), rarity_icon(e["rarity"]))]), "🎒 Kembali ke Bag"])
    return [reply(frame("Equip", body, "💡 Tips: pasang lagi dengan <b>equip %d %s</b>." % (w["id"], e["item"]), icon="🛡️"))]

def cmd_use(st, args, tg):
    BAGT = "💡 Tips: cek isi tas dengan <b>bag</b>."
    if not args:
        return [reply(rej("Format: use <item>", tips="💡 Tips: contoh <b>use zest</b>."))]
    item = args[0]
    if item in PLAYER_FOOD:
        if st["bag"].get(item, 0) <= 0:
            return [reply(reject_styled("%s tidak ada di Bag" % game_item(item), tips="💡 Tips: beli di <b>tavern</b>."))]
        bag_take(st, item, 1)
        nm_, _p, stam, em = PLAYER_FOOD[item]
        st["stamina"] = min(20, st["stamina"] + stam)
        body = blk(em, "Kamu makan %s" % nm_, [("⚡ Stamina:", ["⚡ +%d" % stam, "🔋 Sekarang %d/20" % st["stamina"]])])
        return [reply(frame("Makan", body, "💡 Tips: jelajah dengan <b>explore &lt;lokasi&gt;</b> (1 stamina).", icon="🍽️"))]
    if item == "lantern":
        if not bag_take(st, "lantern", 1):
            return [reply(rej("Lantern tidak ada di Bag", tips=BAGT))]
        st["lantern_ts"] = now() + 3600
        body = blk("🏮", "Lantern menyala", ["⏱️ Durasi: 1 jam", ("✨ Efek:", ["🌙 Peluang Legendary malam hari x2"])])
        return [reply(frame("Lantern", body, "💡 Tips: jelajah di malam hari dengan <b>explore &lt;lokasi&gt;</b>.", icon="🏮"))]
    if item == "oldmap":
        if st.get("ruins_open"):
            return [reply(rej("Forgotten Ruins sudah terbuka", tips="💡 Tips: jelajah dengan <b>explore ruins</b>."))]
        if st["lv"] < 15:
            return [reply(rej("Butuh Tamer Lv15 untuk membaca Old Map", tips="💡 Tips: lihat levelmu dengan <b>profile</b>."))]
        if not bag_take(st, "oldmap", 1):
            return [reply(rej("Old Map tidak ada di Bag", tips=BAGT))]
        st["ruins_open"] = True
        body = blk("🗺️", "Forgotten Ruins terbuka", [("✨ Efek:", ["🏛️ Terbuka permanen"])])
        return [reply(frame("Old Map", body, "💡 Tips: jelajah dengan <b>explore ruins</b>.", icon="🗺️"))]
    if item == "riftcompass":
        if not bag_take(st, "riftcompass", 1):
            return [reply(rej("Rift Compass tidak ada di Bag", tips=BAGT))]
        st["compass"] = True
        body = blk("🧭", "Rift Compass aktif", [("✨ Explore berikutnya:", ["🐾 Pasti ketemu Wisp liar", "🌟 Rarity naik 1 tingkat", "✨ Shiny x5"])])
        return [reply(frame("Rift Compass", body, "💡 Tips: pakai sekarang dengan <b>explore &lt;lokasi&gt;</b>.", icon="🧭"))]
    return [reply(rej("Item itu tidak bisa dipakai langsung", tips="💡 Tips: makanan Wisp diberikan dengan <b>give &lt;id&gt; &lt;item&gt;</b>."))]

def cmd_give(st, args, tg):
    if len(args) < 2:
        return [reply(rej("Format: give <id wisp> <item>", tips="💡 Tips: contoh <b>give 3 bite</b>."))]
    w = wisp_of(st, args[0])
    if not w:
        return [reply(rej("Wisp #%s tidak ada" % args[0], tips="💡 Tips: lihat daftar Wisp dengan <b>wisp</b>."))]
    item = item_key(args[1])
    name = wisp_name(w)
    label = consumable_name(item, shop_icon(item))
    if st["bag"].get(item, 0) <= 0:
        return [reply(reject_styled("%s tidak ada di tas" % label,
                                    tips="💡 Tips: cek isi tas dengan <b>bag</b>."))]
    CT = "💡 Tips: cek kondisi Wisp dengan <b>wispinfo %d</b>." % w["id"]
    if item in LEGACY_TONIC_LABELS:
        return [reply(reject_styled("%s belum bisa digunakan" % label, tips=CT,
                                    rows=["Item tetap tersimpan di tas."]))]
    if item in TONICS:
        current = active_tonic(w)
        if current:
            return [reply(reject_styled("%s masih punya efek %s" % (name, consumable_name(current["item"])),
                                        tips=CT, rows=["⚔️ Sisa: %d battle" % current["battles"],
                                                       "%s tidak terpakai." % label]))]
        bag_take(st, item, 1)
        w["tonic"] = {"item": item, "battles": TONIC_BATTLES}
        body = blk(None, "%s minum %s" % (name, label), [("✨ <b>Efek</b>", [
            TONICS[item][4], "⚔️ Berlaku untuk %d battle berikutnya" % TONIC_BATTLES])], styled_title=True)
        return [reply(frame("Tonic", body, "💡 Tips: cek sisa efek dengan <b>wispinfo %d</b>." % w["id"], icon="🧪"))]
    if item in WISP_FOOD:
        bag_take(st, item, 1)
        eff = feed_wisp(st, w, item)
        msgs = quest_progress(st, "feed")
        body = blk(None, "%s makan %s" % (name, label), [("✨ <b>Efek</b>", eff)], styled_title=True)
        return [reply(frame("Makan", join_msgs(body, msgs), CT, icon="🍽️"))]
    if item in CARE:
        bag_take(st, item, 1)
        if item == "wicker":
            n = random.randint(5, 15)
            gain_aff(st, w, n)
            w["mood"] = min(100, w["mood"] + 12)
            eff = ["💞 +%d affection" % n, "😊 +12 mood"]
        elif item == "plush":
            w["mood"] = min(100, w["mood"] + 15)
            eff = ["😊 +15 mood"]
        else:
            gain_aff(st, w, 5)
            w["mood"] = min(100, w["mood"] + 4)
            eff = ["💞 +5 affection", "😊 +4 mood"]
        body = blk(None, "%s memakai %s" % (name, label), [("✨ <b>Efek</b>", eff)], styled_title=True)
        return [reply(frame("Perawatan", body, CT, icon="🧸"))]
    if item.startswith("huedrop_"):
        el = item.split("_", 1)[1]
        if el not in ELEM_EMOJI:
            return [reply(rej("Elemen Hue Drop tidak dikenal", tips=CT))]
        if el in wisp_base_elems(w):
            return [reply(rej("Wisp sudah punya elemen dasar %s" % el.capitalize(),
                              ["🌈 Hue Drop tidak terpakai."], CT))]
        if wisp_hue_elem(w) == el:
            return [reply(rej("Hue Drop %s masih aktif" % el.capitalize(),
                              ["🌈 Hue Drop tidak terpakai."], CT))]
        bag_take(st, item, 1)
        w["hue_elem"] = el
        w["hue_until"] = now() + 7200
        body = blk(None, "%s memakai %s" % (name, game_item(item)), [("✨ <b>Efek</b>", [
            "Tambahan %s selama 2 jam; elemen dasar tetap." % element_name(el)])], styled_title=True)
        return [reply(frame("Hue Drop", body, CT, icon="🌈"))]
    return [reply(rej("Item itu tidak bisa diberikan ke Wisp", tips="💡 Tips: cek isi tas dengan <b>bag</b>."))]
