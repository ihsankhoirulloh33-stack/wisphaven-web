from html import escape as html_escape
# WispHaven engine core: state, time, templates, dispatch.
import json, os, random, time, threading, secrets
from contextvars import ContextVar
import re as _re
from gamedata import *

STATE_LOCK = threading.RLock()
WIB = 7 * 3600
STATE_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "wisphaven_state.json")

def now():
    return time.time()

def wib():
    return time.gmtime(time.time() + WIB)

def hhmm():
    t = wib()
    return "%02d:%02d" % (t.tm_hour, t.tm_min)

def is_night():
    h = wib().tm_hour
    return h >= 18 or h < 6

def daynight():
    return "🌙" if is_night() else "☀️"

def today():
    t = wib()
    return "%04d-%02d-%02d" % (t.tm_year, t.tm_mon, t.tm_mday)

def mult(lv):
    return 1 + 0.1 * (lv - 1) if lv <= 30 else 3.9 + 0.05 * (lv - 30)

def wisp_stats(rarity, lv):
    b = BASE_STATS[rarity]
    m = mult(lv)
    return round(b[0] * m), round(b[1] * m)

def new_state(tg_name):
    return {
        "name": tg_name or "Tamer", "id_tamer": "T-0001",
        "lv": 1, "exp": 0, "stamina": 20, "stamina_ts": now(), "gold": 300,
        "daily_ts": 0, "date": today(),
        "bag": {"clayorb": 5, "tonic": 2, "bite": 3},
        "pack": {"slots": 1, "items": [None, None, None], "auto": [True, True, True]},
        "team": [0, 0, 0], "wisps": {}, "next_wisp_id": 1,
        "house": {"lv": 1, "upgrading": 0, "done_ts": 0, "furniture": []},
        "nest": {"lv": 0, "upgrading": 0, "done_ts": 0, "breed": None, "cooldown_ts": 0},
        "workbench": False, "recipes": [],
        "quests": [], "quests_done": 0,
        "locations": ["meadow"], "ruins_open": False,
        "bazaar_limits": {}, "bazaar_stock": None, "bazaar_stock_slot": "",
        "wanderer_notify": False, "wanderer_last_notice": "",
        "dex": [], "badges": [], "active_badge": None,
        "pending": None, "confirm": None,
        "lantern_ts": 0, "compass": False, "play_ts": 0,
        "started": False, "starter_chosen": False,
    }

_db = {"chats": {}}

def set_state_path(path):
    """Dipanggil dari Java dengan folder data internal app (filesDir). Pindahkan save lama bila ada."""
    global STATE_PATH, _db
    old = STATE_PATH
    STATE_PATH = path
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if not os.path.exists(path) and os.path.exists(old) and old != path:
        try:
            import shutil
            shutil.copyfile(old, path)
        except Exception:
            pass
    _db = {"chats": {}}
    load(force=True)

def _read_json(p):
    with open(p, "r") as f:
        d = json.load(f)
    if not isinstance(d, dict) or not isinstance(d.get("chats"), dict):
        raise ValueError("format state salah")
    return d

def migrate_state():
    """v1.4: Sigil elemen lama -> Glyph / Sigil Legendary elemen. Aman dijalankan berulang."""
    for st in _db.get("chats", {}).values():
        bag = st.get("bag", {})
        for k in list(bag.keys()):
            base, _, rar = k.partition(":")
            if base in OLD_SIGIL_LEG:
                n = bag.pop(k)
                nk = (OLD_SIGIL_LEG[base] if rar == "legendary" else "sigil") + ":" + rar
                bag[nk] = bag.get(nk, 0) + n
        for w in st.get("wisps", {}).values():
            # Legacy saves used elem2 for either breeding or a timed Hue Drop.
            legacy_hue_until = w.pop("elem2_ts", 0)
            if legacy_hue_until and w.get("elem2"):
                w.setdefault("hue_elem", w["elem2"])
                w.setdefault("hue_until", legacy_hue_until)
                w["elem2"] = ""
            for slot, e in (w.get("equip") or {}).items():
                if e:
                    e.pop("dura", None)
                if e and e.get("item") in OLD_SIGIL_LEG:
                    e["item"] = OLD_SIGIL_LEG[e["item"]] if e.get("rarity") == "legendary" else "sigil"
        for sl in (st.get("bazaar_stock") or []):
            if sl.get("item") in OLD_SIGIL_LEG:
                sl["item"] = "sigil"
                if sl.get("stock_rarity") == "legendary":
                    sl["stock_rarity"] = "epic"
        it = (st.get("pack") or {}).get("items") or []
        for i, x in enumerate(it):
            if x and isinstance(x, list) and x[0] in OLD_SIGIL_LEG:
                x[0] = "sigil"
        # v1.7: Pack hanya makanan Wisp dan Tonic; bahan di Pack dikembalikan ke Bag (tanpa kehilangan jumlah)
        for i, x in enumerate(it):
            if x and x[0] in MATERIALS:
                st.setdefault("bag", {})
                st["bag"][x[0]] = st["bag"].get(x[0], 0) + int(x[1])
                it[i] = None

_loaded = False
_keep_backup_on_save = False

def load(force=False):
    """Baca save dari file hanya sekali (cache di memori); simpan ke file tetap tiap perubahan (save())."""
    global _loaded
    if _loaded and not force:
        return
    _load_impl()
    _loaded = True

def _load_impl():
    global _db, _keep_backup_on_save
    _keep_backup_on_save = False
    if not os.path.exists(STATE_PATH) and not os.path.exists(STATE_PATH + ".bak"):
        if not _db.get("chats"):
            _db = {"chats": {}}
        return
    # Until the primary is verified, never rotate it over the backup.
    _keep_backup_on_save = True
    for p in (STATE_PATH, STATE_PATH + ".bak"):
        try:
            _db = _read_json(p)
            migrate_state()
            _keep_backup_on_save = p != STATE_PATH
            return
        except Exception:
            continue
    # file ada tapi rusak: JANGAN timpa dengan data kosong
    if _db.get("chats"):
        return
    try:
        os.replace(STATE_PATH, STATE_PATH + ".corrupt-%d" % int(time.time()))
    except Exception:
        pass
    _db = {"chats": {}}

def save():
    global _keep_backup_on_save
    tmp = STATE_PATH + ".tmp"
    with open(tmp, "w") as f:
        json.dump(_db, f)
        f.flush()
        os.fsync(f.fileno())
    if not _keep_backup_on_save and os.path.exists(STATE_PATH):
        try:
            os.replace(STATE_PATH, STATE_PATH + ".bak")
        except Exception:
            pass
    os.replace(tmp, STATE_PATH)
    _keep_backup_on_save = False

def get_state(cid, tg_name=None):
    cid = str(cid)
    if cid not in _db["chats"]:
        _db["chats"][cid] = new_state(tg_name)
    return _db["chats"][cid]

MAX_WISPS = 50


def wisp_capacity_full(st):
    return len(st["wisps"]) >= MAX_WISPS


def wisp_capacity_rejection(st):
    return rej("Batas Wisp tercapai", ["🐾 Wisp dipelihara: %d/%d" % (len(st["wisps"]), MAX_WISPS)],
               "💡 Tips: kosongkan tempat dengan <b>release &lt;id&gt;</b>. Lihat daftar dengan <b>wisp</b>.")


def wisp_new(st, dexnum, lv, aff=20, mood=60, shiny=False):
    name, emoji, elem, rar = SPECIES[dexnum]
    hp, atk = wisp_stats(rar, lv)
    wid = st["next_wisp_id"]
    st["next_wisp_id"] += 1
    w = {"id": wid, "dex": dexnum, "lv": lv, "exp": 0, "hp": hp, "mood": mood, "aff": aff,
         "shiny": shiny, "nick": "", "equip": {}, "elem2": "", "hue_elem": "", "hue_until": 0,
         "resting": False, "rest_ts": 0, "mood_ts": now()}
    st["wisps"][str(wid)] = w
    return w

def wisp_of(st, wid):
    return st["wisps"].get(str(wid))

def active_wisp(st):
    if st["team"][0]:
        return wisp_of(st, st["team"][0])
    return None

def battle_active(st):
    p = st.get("pending")
    return bool(p and p.get("runes") and not p.get("beaten"))

def breeding_parent(st, wid):
    breed = st["nest"].get("breed")
    return bool(breed and wid in (breed["p1"], breed["p2"]))

def dex_of(w):
    return SPECIES[w["dex"]]

def wisp_base_elems(w):
    elems = [dex_of(w)[2]]
    inherited = w.get("elem2")
    if inherited and inherited not in elems:
        elems.append(inherited)
    return elems

def wisp_hue_elem(w):
    hue = w.get("hue_elem")
    return hue if hue and now() < w.get("hue_until", 0) else None

def wisp_elem(w):
    elems = wisp_base_elems(w)
    hue = wisp_hue_elem(w)
    if hue and hue not in elems:
        elems.append(hue)
    return elems

def wisp_maxhp(w):
    hp, _ = wisp_stats(dex_of(w)[3], w["lv"])
    return hp + int(w.get("bhp", 0))

def wisp_atk(w):
    """ATK dasar Wisp (rarity + level) plus bonus datar permanen dari breeding."""
    _, atk = wisp_stats(dex_of(w)[3], w["lv"])
    return atk + int(w.get("batk", 0))

def add_gold(st, n):
    st["gold"] = max(0, st["gold"] + n)

def bag_add(st, item, n):
    st["bag"][item] = st["bag"].get(item, 0) + n

def bag_take(st, item, n):
    have = st["bag"].get(item, 0)
    if have < n:
        return False
    st["bag"][item] = have - n
    if st["bag"][item] <= 0:
        del st["bag"][item]
    return True

def typed_name(key):
    """Nama yang diketik pemain untuk kunci internal (bahanmentah -> wildhide)."""
    return {"bahanmentah": "wildhide", "grandtonic": "guardtonic",
            "favoritedish": "moonberrypie"}.get(key, key)

def item_key(key):
    return {"guardtonic": "grandtonic", "moonberrypie": "favoritedish"}.get(key, key)

SHOP_NAMES = {"packslot2": "Pack Slot 2", "packslot3": "Pack Slot 3", "workbench": "Workbench"}

def item_label(key):
    if key in LEGACY_TONIC_LABELS:
        return LEGACY_TONIC_LABELS[key][0]
    if ":" in key:
        base, rar = key.split(":", 1)
        if base in EXCLUSIVE and rar == "excl":
            return EXCLUSIVE[base][0] + " \U0001F49E"
        if base in EQUIP_ALL:
            if rar == "legendary" and base in LEG_NAMES:
                return LEG_NAMES[base]
            return "%s (%s)" % (EQUIP_ALL[base][0], RARITY_LABEL.get(rar, rar).split()[-1])
    if key.startswith("huedrop_"):
        return "Hue Drop (%s)" % key.split("_")[1].capitalize()
    for table in (ORBS, TONICS, WISP_FOOD, PLAYER_FOOD, SPECIAL, FURNITURE, BUNDLES, CARE):
        if key in table:
            return table[key][0]
    if key in EQUIP_ALL:
        return EQUIP_ALL[key][0]
    if key in KHAS:
        return KHAS[key][0]
    if key in MATERIALS:
        return MATERIALS[key][0]
    if key in PURE_NAMES:
        return PURE_NAMES[key]
    if key in SHOP_NAMES:
        return SHOP_NAMES[key]
    if key == "starflare":
        return "Starflare"
    if key == "huedrop":
        return "Hue Drop"
    return key

def entity_name(icon, label):
    return "%s <b>%s</b>" % (icon, html_escape(label))

def consumable_name(key, fallback="📦"):
    if key in WISP_FOOD:
        icon = WISP_FOOD[key][2]
    elif key in TONICS:
        icon = TONICS[key][3]
    elif key in LEGACY_TONIC_LABELS:
        icon = LEGACY_TONIC_LABELS[key][1]
    else:
        icon = fallback
    return entity_name(icon, item_label(key))

def wisp_name(w):
    name, icon, _, _ = dex_of(w)
    return entity_name(icon, name)

def active_tonic(w):
    tonic = w.get("tonic") or {}
    if tonic.get("item") in TONICS and tonic.get("battles", 0) > 0:
        return tonic
    return None

def feed_wisp(st, w, item, hp_max=None):
    """Apply one already-selected portion. The caller owns item consumption."""
    percent, bond = WISP_FOOD_EFFECT[item]
    maximum = wisp_maxhp(w) if hp_max is None else hp_max
    hp_before, mood_before, aff_before = w["hp"], w["mood"], w["aff"]
    heal = min(max(0, maximum - hp_before), round(maximum * percent / 100))
    w["hp"] += heal
    gain_aff(st, w, bond)
    mood_multiplier = 1.2 if "bowl" in st["house"]["furniture"] else 1.0
    w["mood"] = min(100, mood_before + round(bond * mood_multiplier))
    return ["❤️ HP +%d" % heal,
            "💞 Affection +%d" % (w["aff"] - aff_before), "😊 Mood +%d" % (w["mood"] - mood_before)]

# ---------- templates ----------

# ---------- v1.12: template baku (header, blok, baris, tips) ----------
SEPL = "\u00b7 " * 14 + "\u00b7"
L1 = "\u2726 "
L2 = "     <b>\u203a</b> "
L3 = " " * 11 + "<b>↳</b> "   # satu nilai (11 spasi), satu tempat
CUR = {"icon": "\U0001F4DC", "title": "Perintah"}

BAR = "═" * 18
LOGO = "\u25c7 \u2726 \U0001F33F <b>WISPHAVEN</b> \U0001F33F \u2726 \u25c7"

def head(icon, title):
    return "\n".join([BAR, LOGO, BAR,
                      " %s <b>%s</b> \u2013 \U0001F550 %s WIB %s" % (icon, title, hhmm(), daynight())])

def tips_norm(t):
    """Tips: seluruh kalimat miring, nama perintah tebal miring."""
    if not t:
        return t
    t = t.replace("<i>", "").replace("</i>", "")
    t = t.replace("<b><b>", "<b>").replace("</b></b>", "</b>")
    pre = ""
    if t.startswith("\U0001F4A1 "):
        pre, t = "\U0001F4A1 ", t[2:]
    out = []
    for part in _re.split(r"(<b>.*?</b>)", t):
        if not part:
            continue
        if part.startswith("<b>") and part.endswith("</b>"):
            out.append("<b><i>%s</i></b>" % part[3:-4])
        else:
            core = part.strip()
            if not core:
                out.append(part)
                continue
            lead = part[:len(part) - len(part.lstrip())]
            trail = part[len(part.rstrip()):]
            out.append("%s<i>%s</i>%s" % (lead, core, trail))
    return pre + "".join(out)

MAT_EMOJI = {"kayu": "\U0001FAB5", "batu": "\U0001FAA8", "essence": "\u2728", "herbal": "\U0001F33F", "bahanmentah": "\U0001F969"}

def matlines(mats):
    return ["%s ×%d" % (game_item(m), n) for m, n in mats.items()]

def money_rows(need, have):
    return ["\U0001F4B0 Butuh: %d G" % need, "\U0001F45B Kamu punya: %d G" % have]

def join_msgs(body, msgs):
    if msgs:
        return body + "\n\n" + "\n\n".join(msgs)
    return body

def blk(icon, title, rows=None, *, styled_title=False):
    """Satu blok: judul bertanda \u2726 lalu baris \u203a. Baris berisi tuple (teks, [sub]) atau str."""
    heading = title if styled_title else "<b>%s</b>" % title
    out = [L1 + (("%s " % icon) if icon else "") + heading]
    for r in rows or []:
        if isinstance(r, tuple):
            out.append(L2 + r[0])
            for sub in r[1]:
                out.append(L3 + sub)
        else:
            out.append(L2 + r)
    return "\n".join(out)

def frame(title, body, tips=None, icon="📜"):
    out = [head(icon, title), "", body]
    return with_tips(out, tips)

def with_tips(lines, tips):
    return "\n".join([*lines, SEPL, tips_norm(tips)] if tips else lines)

def _plain(s):
    s = _re.sub(r"</?[bi]>", "", s).strip().rstrip(".")
    return html_escape(s, quote=False)

def rej(title, rows=None, tips=None):
    """Penolakan berbentuk blok: judul polos (tanpa tag), baris opsional."""
    return reject(title, tips, rows)

def reject(reason_html, tips=None, rows=None):
    """Penolakan: satu blok \u2726 \u26a0\ufe0f + Tips satu kalimat."""
    reason = _plain(reason_html)
    body = blk("\u26a0\ufe0f", reason, rows)
    return frame(CUR["title"], body, tips or "\U0001F4A1 Tips: ketik <b>help</b> untuk melihat perintah yang tersedia.", icon=CUR["icon"])

def reject_styled(reason, tips=None, rows=None):
    """A rejection with curated entity labels already HTML-escaped by entity_name."""
    body = blk("⚠️", reason, rows, styled_title=True)
    return frame(CUR["title"], body, tips or "💡 Tips: ketik <b>help</b> untuk melihat perintah yang tersedia.", icon=CUR["icon"])

def reject_plain(reason_html, tips=None):
    return with_tips([BAR, LOGO, BAR, "", blk("⚠️", _plain(reason_html))], tips)

def nm_id(w):
    return "%s <b>#%d</b>" % (wisp_name(w), w["id"])

def blocks(*parts):
    return "\n\n".join(p for p in parts if p)

def game_item(key, icon=None):
    base = key.split(":", 1)[0]
    if icon is None:
        if base in MAT_EMOJI:
            icon = MAT_EMOJI[base]
        elif base in KHAS:
            icon = KHAS[base][1]
        elif base in ORBS:
            icon = "🔮"
        elif base in PLAYER_FOOD:
            icon = PLAYER_FOOD[base][3]
        elif base in PURE_NAMES:
            icon = "💠"
        elif base in EQUIP_ALL:
            icon = "🧶" if base == "woolcollar" else SLOT_EMOJI[EQUIP_ALL[base][1]]
        elif base in FURNITURE:
            icon = "🪑"
        elif base.startswith("huedrop"):
            icon = "🌈"
        else:
            icon = {"starflare": "🌟", "riftcompass": "🧭", "oldmap": "🗺️", "lantern": "🏮", "workbench": "⚒️"}.get(base, "📦")
    return consumable_name(key, icon)

def rarity_icon(rarity):
    return RARITY_LABEL.get(rarity, "").split(" ", 1)[0]

def element_name(element):
    return entity_name(ELEM_EMOJI.get(element, "✨"), element.capitalize())

def location_name(key):
    return entity_name(LOCATION_ICONS.get(key, "🗺️"), LOCATIONS[key][0])

def badge_name(name):
    return entity_name(BADGE_DISPLAY.get(name, ("🏅", ""))[0], name)

def owned_badges(st):
    return list(dict.fromkeys(name for name in (st.get("badges") or ())
                              if isinstance(name, str) and name))


def active_badge_name(st):
    name = st.get("active_badge")
    return name if isinstance(name, str) and name in owned_badges(st) else None


def profile_view(st):
    rows = []
    for i, wid in enumerate(st["team"], 1):
        w = wisp_of(st, wid) if wid else None
        rows.append("<b>[ %d ]</b> %s" % (i, nm_id(w) if w else "➖ Kosong"))
    active = active_badge_name(st)
    display_badge = ["🏅 Badge: %s" % badge_name(active)] if active else []
    body = blocks(
        blk("👤", "<b>%s</b> · %s" % (html_escape(st["name"]), html_escape(st["id_tamer"])), [
            *display_badge, "⭐ Lv%d · ✨ EXP %d/%d" % (st["lv"], st["exp"], 30 * st["lv"]),
            "💰 Gold: %d G" % st["gold"], "⚡ Stamina: %d/20" % st["stamina"]], styled_title=True),
        blk("🏠", "Rumah", ["Lv%d" % st["house"]["lv"]]), blk("👥", "Tim Wisp", rows))
    return frame("Profile", body, "💡 Tips: lihat detail tim dengan <b>team</b>.", icon="👤")

def main_menu_kb():
    return [[("🗺️ Explore", "cmd:explore"), ("🐾 Wisp", "cmd:wisp"), ("🏠 Rumah", "cmd:rumah")],
            [("🛒 Toko", "cmd:toko"), ("🎒 Pack", "cmd:pack"), ("📋 Quest", "cmd:quest")],
            [("👤 Profil", "cmd:profile"), ("⚒️ Workbench", "cmd:workbench"), ("🥚 Nest", "cmd:nest")]]

def reply(text, kb=None):
    return {"text": text, "kb": kb}

# ---------- single-use player confirmations ----------
_CONFIRM_TTL = 180
CONFIRM_ACTOR = ContextVar("confirm_actor", default=None)
_CONFIRM_REPLAY = ContextVar("confirm_replay", default=None)


def confirmation_pending_execution():
    """True only while routing a verified, single-use approval."""
    return _CONFIRM_REPLAY.get() is not None


def confirm_action(st, action, terms, title, icon, action_label, rows):
    """Preview a transaction, or allow an exact replay after the owner approves."""
    action = list(action)
    signature = json.dumps(terms, ensure_ascii=True, sort_keys=True, separators=(",", ":"))
    approved = _CONFIRM_REPLAY.get()
    if approved is not None:
        if approved["action"] == action and approved["terms"] == signature:
            return None
        return [reply(frame(title, blk("⚠️", "Rincian aksi berubah"),
                            "💡 Tips: jalankan lagi perintahnya untuk melihat rincian terbaru.", icon=icon))]
    token = secrets.token_hex(8)
    st["confirm"] = {
        "token": token, "actor": CONFIRM_ACTOR.get(), "until": now() + _CONFIRM_TTL,
        "action": action, "terms": signature, "title": title, "icon": icon,
    }
    question = ("Apakah kamu ingin melakukan %s? ketik <b>ya</b> untuk konfirmasi "
                "dan <b>tidak</b> untuk membatalkan.") % html_escape(action_label)
    body = blocks(blk(None, "Rincian aksi", rows), question)
    return [reply(frame(title, body, icon=icon),
                  [[("✅ Ya", "cmd:ya " + token), ("❌ Tidak", "cmd:tidak " + token)]])]


def run_confirmation(st, args, yes, dispatch, *, allow_plain=False):
    pending = st.get("confirm")
    token = pending.get("token") if isinstance(pending, dict) else None
    if not args and allow_plain and not token:
        return [reply(frame("Konfirmasi", blk("⚠️", "Tidak ada aksi yang menunggu konfirmasi"),
                            "💡 Tips: ulangi perintah untuk melihat konfirmasi baru.", icon="⚠️"))]
    # Only typed replies may omit the token. Old tokenless buttons must stay invalid.
    if not token or (args != [token] and (args or not allow_plain)):
        return [reply(frame("Konfirmasi", blk("⚠️", "Konfirmasi ini sudah tidak berlaku"),
                            "💡 Tips: ulangi perintah untuk melihat konfirmasi baru.", icon="⚠️"))]
    if pending["actor"] != CONFIRM_ACTOR.get():
        return [reply(frame("Konfirmasi", blk("⚠️", "Hanya pemain yang memulai aksi ini yang bisa mengonfirmasi."),
                            icon="⚠️"))]
    st["confirm"] = None
    title, icon = pending["title"], pending["icon"]
    if now() >= pending["until"]:
        return [reply(frame(title, blk("⚠️", "Konfirmasi ini sudah kedaluwarsa"),
                            "💡 Tips: ulangi perintah untuk melihat konfirmasi baru.", icon=icon))]
    if not yes:
        return [reply(frame(title, blk("❌", "Dibatalkan", ["Gold, bahan, dan Wisp tidak berubah."]), icon=icon))]
    cmd, *arguments = pending["action"]
    proof = _CONFIRM_REPLAY.set(pending)
    try:
        return dispatch(cmd, arguments, title, icon)
    finally:
        _CONFIRM_REPLAY.reset(proof)


# ---------- per-message timers ----------

def process_timers(st):
    t = now()
    # stamina +1 per 5 min
    elapsed = t - st.get("stamina_ts", t)
    gain = int(elapsed // 300)
    if gain > 0:
        st["stamina"] = min(20, st["stamina"] + gain)
        st["stamina_ts"] = st.get("stamina_ts", t) + gain * 300
    # day reset
    if st.get("date") != today():
        st["date"] = today()
        st["bazaar_limits"] = {}
        st["quests"] = []
        st["quests_done"] = 0
    if not st["quests"]:
        st["quests"] = gen_quests(st)
        st["quests_done"] = 0
    # house upgrade done
    h = st["house"]
    if h.get("upgrading") and t >= h.get("done_ts", 0):
        h["lv"] = h["upgrading"]
        h["upgrading"] = 0
    # nest build/upgrade done
    n = st["nest"]
    if n.get("upgrading") and t >= n.get("done_ts", 0):
        # Ignore invalid upgrades that were already queued by an older APK.
        if n["upgrading"] == n["lv"] + 1 and n["upgrading"] in NEST_BUILD:
            n["lv"] = n["upgrading"]
        n["upgrading"] = 0
    # wisps: mood decay, rest regen, offline regen
    hlv = st["house"]["lv"]
    mood_per = 5400 if hlv >= 3 else 3600
    if "rug" in h.get("furniture", []):
        mood_per = int(mood_per * 1.15)
    for w in st["wisps"].values():
        mt = w.get("mood_ts", t)
        dec = int((t - mt) // mood_per)
        if dec > 0:
            slow = 1.0
            tm = trinket_mult(w, "dreamtrinket")
            if tm:
                dec = int(dec * (1 - min(0.8, 0.10 * tm)))
            w["mood"] = max(0, w["mood"] - dec)
            w["mood_ts"] = mt + dec * mood_per
        maxhp = wisp_maxhp(w)
        if w.get("resting"):
            rate = REST_RATE.get(hlv, 2.0)
            if "bed" in h.get("furniture", []):
                rate *= 1.25
            hrs = (t - w.get("rest_ts", t)) / 3600.0
            heal = int(maxhp * rate * hrs)
            if heal > 0:
                w["hp"] = min(maxhp, w["hp"] + heal)
                w["rest_ts"] = t
        elif hlv >= 5 and w["id"] == st["team"][0] and w["hp"] < maxhp:
            hrs = min(8.0, (t - w.get("rest_ts", t)) / 3600.0)
            heal = int(maxhp * 0.03 * hrs)
            if heal > 0:
                w["hp"] = min(maxhp, w["hp"] + heal)
                w["rest_ts"] = t
    # breeding hatch
    br = st["nest"].get("breed")
    if br and (wisp_of(st, br["p1"]) is None or wisp_of(st, br["p2"]) is None):
        # Old saves could release a parent before the egg hatched.
        st["nest"]["breed"] = None
        add_gold(st, 200)
        st["pending_breed_refund"] = True
    elif br and t >= br["hatch_ts"] and not wisp_capacity_full(st):
        # An existing egg waits safely if the collection has reached capacity.
        child = breed_child(st, br)
        st["nest"]["breed"] = None
        st["nest"]["cooldown_ts"] = t + 3600
        st["pending_hatch"] = child["id"]

def trinket_mult(w, key):
    """Pengali rarity trinket (Common 1, Uncommon 2, Rare 3, Epic 5, Legendary 8); 0 bila tidak terpasang."""
    e = w.get("equip", {}).get("trinket")
    if e and e.get("item") == key:
        return EQUIP_MULT.get(e.get("rarity"), 1)
    return 0

def has_trinket(w, key):
    e = w.get("equip", {}).get("trinket")
    return e and e.get("item") == key

def gen_quests(st):
    n = random.randint(2, 4)
    types = random.sample(QUEST_TYPES, n)
    out = []
    for tp in types:
        if tp == "explore":
            out.append({"type": tp, "need": 6 + st["lv"] // 5, "have": 0, "done": False})
        elif tp == "win":
            out.append({"type": tp, "need": 3, "have": 0, "done": False})
        elif tp == "catch":
            out.append({"type": tp, "need": 1, "have": 0, "done": False})
        elif tp == "feed":
            out.append({"type": tp, "need": 2, "have": 0, "done": False})
        elif tp == "gather":
            out.append({"type": tp, "need": 4, "have": 0, "done": False})
    return out

def quest_progress(st, tp, n=1):
    reward_txt = []
    for q in st["quests"]:
        if q["type"] == tp and not q["done"]:
            q["have"] += n
            if q["have"] >= q["need"]:
                q["done"] = True
                st["quests_done"] += 1
                g = 50 + 5 * st["lv"]
                add_gold(st, g)
                w = active_wisp(st)
                if w:
                    before_aff = w["aff"]
                    gain_aff(st, w, 10)
                rows = ["💰 +%d G" % g]
                if w:
                    rows.append("💞 Affection %s +%d" % (wisp_name(w), w["aff"] - before_aff))
                reward_txt.append(blk("📋", "Quest selesai!", rows))
                if st["quests_done"] == len(st["quests"]):
                    add_gold(st, 100)
                    reward_txt.append(blk("🎉", "Semua quest harian selesai!", ["💰 Bonus +100 G"]))
    return reward_txt

def gain_aff(st, w, n):
    tm = trinket_mult(w, "ribbontrinket")
    if tm:
        n = int(n * (1 + 0.10 * tm))
    if st["house"]["lv"] >= 4:
        n = int(n * 1.1)
    w["aff"] += n

def gain_wisp_exp(w, n):
    if w["lv"] >= 50:
        return []
    tm = trinket_mult(w, "suntrinket")
    if tm:
        n = int(n * (1 + 0.03 * tm))
    msgs = []
    w["exp"] += n
    while w["lv"] < 50:
        need = 25 * w["lv"]
        if w["exp"] < need:
            break
        w["exp"] -= need
        old_max = wisp_maxhp(w)
        w["lv"] += 1
        new_max = wisp_maxhp(w)
        w["hp"] += new_max - old_max
        msgs.append(blk("⬆️", "%s naik ke <b>Lv%d</b>!" % (wisp_name(w), w["lv"]), styled_title=True))
        if w["lv"] == 50:
            w["exp"] = 0
    return msgs

def gain_tamer_exp(st, n):
    msgs = []
    if st["lv"] >= 30:
        return msgs
    st["exp"] += n
    while st["lv"] < 30 and st["exp"] >= 30 * st["lv"]:
        st["exp"] -= 30 * st["lv"]
        st["lv"] += 1
        msgs.append(blk("⬆️", "Tamer naik ke Lv%d!" % st["lv"]))
        opened = []
        for key, (_, lvl) in LOCATIONS.items():
            if lvl == st["lv"] and key not in st["locations"] and key != "ruins":
                st["locations"].append(key)
                opened.append(location_name(key))
        if opened:
            msgs.append(blk("🗺️", "Lokasi baru terbuka", opened))
    return msgs

def check_badges(st, *, caught_wild=False):
    new = []
    got = set(st["badges"])
    d = len(st["dex"])
    def add(b):
        if b not in got:
            st["badges"].append(b)
            new.append(blk("🏅", "Badge baru", [badge_name(b)]))
    if caught_wild:
        add("First Catch")
    if d >= 10:
        add("Dex 10")
    if d >= 25:
        add("Dex 25")
    if d >= 52:
        add("Dex 52")
    for el in ("ember", "tide", "bloom", "dusk", "dawn"):
        allsp = [n for n in SPECIES if SPECIES[n][2] == el]
        if all(n in st["dex"] for n in allsp):
            add("Element Master")
    if any(w.get("shiny") for w in st["wisps"].values()):
        add("Shiny Hunter")
    if any(SPECIES[n][3] == "legendary" for n in st["dex"]):
        add("Legendary Tamer")
    if st["house"]["lv"] >= 5:
        add("Home Sweet Home")
    if st["lv"] >= 30:
        add("Max Tamer")
    if any(w["lv"] >= 50 for w in st["wisps"].values()):
        add("Max Wisp")
    return new

def breed_child(st, br):
    a = wisp_of(st, br["p1"]); b = wisp_of(st, br["p2"])
    dexA, dexB = a["dex"], b["dex"]
    child_dex = dexA if dexA == dexB else random.choice([dexA, dexB])
    ra, rb = dex_of(a)[3], dex_of(b)[3]
    order = ["common", "rare", "epic", "legendary"]
    hi, lo = (ra, rb) if order.index(ra) >= order.index(rb) else (rb, ra)
    roll = random.random()
    if roll < 0.60:
        cr = hi
    elif roll < 0.95:
        cr = lo
    else:
        cr = RARITY_UP.get(hi, hi)
        if ra == "epic" and rb == "epic" and dex_of(a)[2] == "dusk" and dex_of(b)[2] == "dusk":
            child_dex = 48; cr = "legendary"
        elif ra == "rare" and rb == "rare" and dex_of(a)[2] == "tide" and dex_of(b)[2] == "tide":
            child_dex = 20; cr = "epic"
    if SPECIES[child_dex][3] != cr:
        same = [n for n in SPECIES if SPECIES[n][2] == SPECIES[child_dex][2] and SPECIES[n][3] == cr]
        child_dex = random.choice(same) if same else child_dex
        cr = SPECIES[child_dex][3]
    shiny = random.random() < 0.002
    w = wisp_new(st, child_dex, 1, aff=20, mood=60, shiny=shiny)
    hp, atk = wisp_stats(cr, 1)
    nlv = br.get("nest_lv", st["nest"]["lv"])
    # v1.14: warisan 15-30% dari rata-rata stat KEDUA induk (saat breeding), tambahan datar permanen
    if br.get("ph") is not None:
        avg_hp, avg_atk = br["ph"], br["pa"]
    else:
        avg_hp = (wisp_maxhp(a) + wisp_maxhp(b)) / 2.0
        avg_atk = (wisp_atk(a) + wisp_atk(b)) / 2.0
    r = random.uniform(BREED_INHERIT[0], BREED_INHERIT[1])
    bhp = round(avg_hp * r)
    batk = round(avg_atk * r)
    # mutasi: +10% pada satu stat (HP atau ATK), dari stat Lv1 total setelah warisan
    if random.random() < BREED_MUTATION:
        if random.random() < 0.5:
            bhp += max(1, round((hp + bhp) * 0.10))
        else:
            batk += max(1, round((atk + batk) * 0.10))
    # bonus HP Nest: chance, +10% HP dasar Lv1 spesies anak
    if random.random() < NEST_HP_CHANCE.get(nlv, 0.05):
        bhp += max(1, round(hp * 0.10))
    w["bhp"] = bhp
    w["batk"] = batk
    w["hp"] = wisp_maxhp(w)
    ea, eb = dex_of(a)[2], dex_of(b)[2]
    if ea != eb and random.random() < NEST_SECOND_ELEM.get(nlv, 0.10):
        w["elem2"] = eb if SPECIES[child_dex][2] == ea else ea
    if child_dex not in st["dex"]:
        st["dex"].append(child_dex)
    return w

def wanderer_schedule(day):
    """Regenerate today's random slots; there is no persisted schedule or history."""
    rng = random.Random("wanderer-" + day)
    count = rng.randint(5, 8)
    # Leave at least five minutes between start times so arrivals cannot overlap.
    base = sorted(rng.sample(range(1440 - 4 * count), count))
    return tuple(m + 4 * i for i, m in enumerate(base))


def wanderer_window():
    """Return only the active window: date/start key and closing time in WIB."""
    t = wib()
    day = "%04d-%02d-%02d" % (t.tm_year, t.tm_mon, t.tm_mday)
    cur = t.tm_hour * 60 + t.tm_min
    for start in wanderer_schedule(day):
        if start <= cur < start + 5:
            end = (start + 5) % 1440
            return ("%sT%02d:%02d" % (day, start // 60, start % 60),
                    "%02d.%02d" % (end // 60, end % 60))
    return None


def wanderer_notice_chats():
    return [int(cid) for cid, st in _db["chats"].items()
            if cid.isascii() and cid.isdecimal() and int(cid) > 0 and st.get("wanderer_notify")]


def claim_wanderer_notice(cid, slot):
    """Keep only one marker per opted-in player, even across service restarts."""
    st = _db["chats"].get(str(cid))
    if not st or not st.get("wanderer_notify") or st.get("wanderer_last_notice") == slot:
        return False
    st["wanderer_last_notice"] = slot
    return True


def bazaar_stock(st):
    window = wanderer_window()
    if window is None:
        st["bazaar_stock"] = None
        st["bazaar_stock_slot"] = ""
        return None
    slot, _close = window
    if st.get("bazaar_stock_slot") != slot:
        day, start = slot.split("T")
        r = random.Random("bazaar-" + day + "-" + start)
        pool = []
        for k in BAZAAR_EXCLUSIVE:
            pool.append((k, "uncommon"))
        for k in BAZAAR_SPECIAL_PRICE:
            pool.append((k, "common"))
        for k in (*TONICS, *(key for key in WISP_FOOD if key not in BAZAAR_EXCLUSIVE)):
            pool.append((k, "common"))
        for k in ("kayu", "herbal", "bahanmentah", "batu", "essence"):
            pool.append((k, "common"))
        for k in EQUIPMENT:
            pool.append((k, "rare"))
        rarity_roll = []
        for _ in pool:
            x = r.random()
            rarity_roll.append("common" if x < 0.40 else "uncommon" if x < 0.70 else "rare" if x < 0.90 else "epic" if x < 0.98 else "legendary")
        picks = r.sample(range(len(pool)), r.randint(3, 4))
        for i in range(len(pool)):
            if pool[i][0] == "sigil" and rarity_roll[i] == "legendary":
                rarity_roll[i] = "epic"  # Sigil Legendary hanya lewat craft
        st["bazaar_stock"] = [{"item": pool[i][0], "stock_rarity": rarity_roll[i]} for i in picks]
        st["bazaar_stock_slot"] = slot
    return [entry for entry in (st["bazaar_stock"] or []) if bazaar_price(entry["item"]) is not None] or None

def base_price(item):
    for table in (ORBS, TONICS, WISP_FOOD, PLAYER_FOOD, SPECIAL, FURNITURE, CARE):
        if item in table:
            return table[item][1]
    if item in BUNDLES:
        return BUNDLES[item][1]
    if item in MATERIALS:
        return MATERIALS[item][2]
    return None

def bazaar_price(item):
    if item in BAZAAR_EXCLUSIVE:
        return BAZAAR_EXCLUSIVE[item]
    if item in BAZAAR_SPECIAL_PRICE:
        return BAZAAR_SPECIAL_PRICE[item]
    if item in EQUIPMENT:
        return int(EQUIP_PRICE["rare"] * 0.75)  # equipment Rare Wanderer 900 G
    p = base_price(item)
    if p:
        return int(p * 0.75)
    return None

# --- Revisi v1.1 ---
def elem_emoji(w):
    return ELEM_EMOJI.get(dex_of(w)[2], "")

def tips_points(title, points):
    # 💡 <b>Tips:</b> + bullet list (revisi boss 09:12)
    return "\n".join(["💡 <b>%s</b>" % title] + ["▪️ %s" % p for p in points])
