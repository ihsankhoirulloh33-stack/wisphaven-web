# Lapisan web untuk WispHaven (POC). File BARU: tidak mengubah engine.py, gamedata.py, cmds_*.py.
# Semua aturan asli dipanggil dari engine/cmds. Yang baru di sini hanya: jembatan JSON,
# battle 3 slot (memakai rumus damage/HP/elemen asli), dan pembersih teks untuk UI.
import json, os, random, time, calendar, re as _re
import engine
import cmds_basic as cb, cmds_world as cw, cmds_town as ct, cmds_home as ch, cmds_badge as cbd
from engine import (get_state, process_timers, save, load, wisp_of, active_wisp,
                    wisp_maxhp, wisp_atk, dex_of, wisp_elem, wisp_stats, add_gold,
                    gain_aff, gain_wisp_exp, gain_tamer_exp, quest_progress)
from gamedata import (SPECIES, ELEM_EMOJI, RARITY_LABEL, ENEMY_HP_MULT, ENEMY_ATK_MULT,
                      RUNES, RUNE_EMOJI, LOCATIONS)

PATH = '/wh/state.json'
CID = 'web'

# callback engine yang di web sudah digantikan UI native
NATIVE_CB = {'cmd:explore', 'cmd:battle', 'cmd:flee', 'cmd:orbmenu', 'cmd:orb', 'cmd:rune', 'cmd:reroll'}


def _st():
    engine.load()
    st = get_state(CID, 'Tamer')
    h0 = dict(st.get('house') or {})
    n0 = dict(st.get('nest') or {})
    d0 = st.get('date')
    process_timers(st)
    _collect_notices(st, h0, n0, d0)
    return st


def _missed_wanderers(last_ts, now_ts):
    """Hitung kedatangan Wanderer yang sepenuhnya terlewat saat app ditutup."""
    if not last_ts or now_ts - last_ts < 600:
        return 0
    start_day = int((last_ts + engine.WIB) // 86400)
    end_day = int((now_ts + engine.WIB) // 86400)
    count = 0
    for d in range(max(start_day, end_day - 7), end_day + 1):
        t = time.gmtime(d * 86400 + engine.WIB)
        key = "%04d-%02d-%02d" % (t.tm_year, t.tm_mon, t.tm_mday)
        for m in engine.wanderer_schedule(key):
            at = d * 86400 + engine.WIB + m * 60
            if last_ts < at and at + 300 <= now_ts:
                count += 1
    return count


def _collect_notices(st, h0=None, n0=None, d0=None):
    """Peristiwa yang di Telegram dikirim sebagai pesan masuk. Di web disimpan di state
    dan ditampilkan lewat lonceng + badge, karena web tidak bisa push di luar app."""
    notes = st.setdefault('web_notices', [])
    seen = {x.get('id') for x in notes}

    def add(nid, title, body, icon='menu/help.png'):
        if nid in seen:
            return
        notes.append({'id': nid, 'title': title, 'body': body, 'icon': icon, 'ts': int(engine.now())})
        seen.add(nid)

    try:
        win = engine.wanderer_window()
    except Exception:
        win = None
    if win:
        add('wanderer:' + win[0], 'Wanderer datang', 'Bazaar buka sampai %s WIB.' % win[1].replace('.', ':'), 'toko/bazaar.png')
    h = st.get('house') or {}
    if h.get('lv') and not h.get('upgrading') and h0.get('upgrading') and int(h0.get('upgrading')) == int(h['lv']):
        add('house:%s' % h['lv'], 'Rumah selesai upgrade', 'Rumah sekarang Lv%s.' % h['lv'], 'menu/home.png')
    n = st.get('nest') or {}
    if n.get('lv') and not n.get('upgrading') and n0.get('upgrading') and int(n0.get('upgrading')) == int(n['lv']):
        add('nest:%s' % n['lv'], 'Nest selesai dibangun', 'Nest sekarang Lv%s.' % n['lv'], 'menu/breed.png')
    # kabar yang lewat saat app ditutup: kedatangan Wanderer dan quest harian baru
    now_ts = int(engine.now())
    last = st.get('last_active_ts')
    missed = _missed_wanderers(last, now_ts)
    if missed:
        t = time.gmtime(last + engine.WIB)
        add('missed:%d' % now_ts, 'Kabar saat app ditutup',
            '%d kedatangan Wanderer terlewat sejak %02d.%02d WIB. Riwayat stoknya ada di Pasar > Riwayat Bazaar.'
            % (missed, t.tm_hour, t.tm_min), 'toko/bazaar.png')
    if d0 and st.get('date') and st['date'] != d0:
        add('quest:' + st['date'], 'Quest harian baru', '%d quest menunggu hari ini.' % len(st.get('quests') or []),
            'menu/quest.png')
    try:
        _bazaar_history(st, last, now_ts)
    except Exception:
        pass
    st['last_active_ts'] = now_ts
    if len(notes) > 30:
        del notes[:-30]
    return notes


def _stock_for_slot(day, start):
    """Stok bazaar untuk satu slot, dihitung oleh fungsi engine asli.

    engine.bazaar_stock memakai seed "bazaar-<hari>-<mulai>", jadi stok masa lalu bisa
    dihitung ulang persis sama. Caranya: jam engine dibelokkan sebentar ke slot itu.
    """
    parts = day.split("-")
    y, mo, d = int(parts[0]), int(parts[1]), int(parts[2])
    target = calendar.timegm((y, mo, d, 0, 0, 0, 0, 0, 0)) + int(start) * 60 - engine.WIB
    orig = engine.wib
    engine.wib = lambda: time.gmtime(target + engine.WIB)
    try:
        tmp = {"bazaar_stock": None, "bazaar_stock_slot": ""}
        stock = engine.bazaar_stock(tmp)
    finally:
        engine.wib = orig
    out = []
    for e in (stock or []):
        key = e["item"]
        out.append({"key": key, "name": engine.item_label(key), "price": engine.bazaar_price(key),
                    "rarity": e.get("stock_rarity", "common")})
    return out


def _bazaar_history(st, last_ts, now_ts, limit=12):
    """Riwayat kedatangan Wanderer, termasuk yang terlewat saat app ditutup."""
    hist = st.setdefault("web_bazaar_hist", [])
    seen = {h["slot"] for h in hist}
    from_ts = last_ts if last_ts else now_ts - 12 * 3600
    start_day = int((from_ts + engine.WIB) // 86400)
    end_day = int((now_ts + engine.WIB) // 86400)
    for d in range(max(start_day, end_day - 7), end_day + 1):
        t = time.gmtime(d * 86400 + engine.WIB)
        day = "%04d-%02d-%02d" % (t.tm_year, t.tm_mon, t.tm_mday)
        for m in engine.wanderer_schedule(day):
            at = d * 86400 + engine.WIB + m * 60
            if at + 300 > now_ts:          # masih berjalan atau belum mulai
                continue
            slot = "%sT%02d:%02d" % (day, m // 60, m % 60)
            if slot in seen:
                continue
            items = _stock_for_slot(day, m)
            if not items:
                continue
            hist.append({"slot": slot, "day": day, "at": "%02d.%02d" % (m // 60, m % 60),
                         "items": items, "missed": bool(last_ts and at + 300 > last_ts)})
            seen.add(slot)
    hist.sort(key=lambda h: h["slot"])
    if len(hist) > limit:
        del hist[:-limit]
    return hist


def clear_notices():
    st = _st()
    st['web_notices'] = []
    save()
    return _ok(st)


def _plain(out):
    lines = []
    for r in (out or []):
        t = r.get('text') if isinstance(r, dict) else str(r)
        t = _re.sub(r'<[^>]+>', '', t)
        for ln in t.split('\n'):
            ln = ln.strip()
            if not ln or ln.startswith('\u2550') or ln.startswith('\u25c7') or set(ln) <= set('\u00b7 '):
                continue
            lines.append(ln)
    return lines


def _w(w):
    name, emoji, el, rar = dex_of(w)
    return {'id': w['id'], 'dex': w['dex'], 'name': name, 'emoji': emoji, 'elem': el, 'rarity': rar,
            'lv': w['lv'], 'exp': w['exp'], 'need': 25 * w['lv'], 'hp': w['hp'],
            'maxhp': wisp_maxhp(w), 'atk': wisp_atk(w), 'mood': w['mood'], 'aff': w['aff'],
            'shiny': bool(w.get('shiny')), 'elems': wisp_elem(w)}


def _snap(st):
    p = st.get('pending')
    pend = None
    if p:
        nm, em, el, rar = SPECIES[p['dex']]
        pend = {'dex': p['dex'], 'name': nm, 'emoji': em, 'elem': el, 'rarity': rar, 'lv': p['lv'],
                'hp': p['hp'], 'hpmax': p['hpmax'], 'shiny': bool(p.get('shiny')),
                'beaten': bool(p.get('beaten')), 'runes': p.get('runes'),
                'rerolled': bool(p.get('rerolled'))}
    return {
        'name': st['name'], 'lv': st['lv'], 'exp': st['exp'], 'need': 30 * st['lv'],
        'gold': st['gold'], 'stamina': st['stamina'], 'night': engine.is_night(),
        'hhmm': engine.hhmm(), 'day': engine.daynight(),
        'started': bool(st.get('started')), 'chosen': bool(st.get('starter_chosen')),
        'team': [_w(wisp_of(st, i)) if i else None for i in st['team']],
        'wisps': [_w(w) for w in sorted(st['wisps'].values(), key=lambda x: x['id'])],
        'bag': {k: v for k, v in st['bag'].items() if v > 0},
        'dex': len(st['dex']), 'locs': st['locations'], 'pending': pend,
    }


def _snapx(st):
    s = _snap(st)
    try:
        own = ct.owned_equip(st)
    except Exception:
        own = {}
    s['equip'] = own
    h = st.get('house') or {}
    n = st.get('nest') or {}
    s['house'] = {'lv': h.get('lv', 1), 'up': h.get('upgrading') or 0, 'done': h.get('done_ts') or 0,
                  'furn': h.get('furniture') or []}
    s['nest'] = {'lv': n.get('lv', 0), 'up': n.get('upgrading') or 0, 'done': n.get('done_ts') or 0,
                 'breed': n.get('breed')}
    s['badges'] = engine.owned_badges(st)
    s['active_badge'] = engine.active_badge_name(st)
    s['quests'] = st.get('quests') or []
    s['notices'] = st.get('web_notices') or []
    s['bazaar_hist'] = st.get('web_bazaar_hist') or []
    s['pack'] = st.get('pack') or {}
    s['workbench'] = bool(st.get('workbench'))
    s['dexlist'] = sorted(st.get('dex') or [])
    s['shops'] = [{'key': k, 'name': v[0], 'kind': v[1], 'open': ct.shop_open(k), 'hours': ct._hours(k),
                   'stock': [{'key': it, 'price': pr, 'desc': ds} for it, pr, ds in gd.shop_stock(k)]}
                  for k, v in gd.SHOPS.items()]
    items = []
    for k, num in sorted(st['bag'].items()):
        if num <= 0:
            continue
        base = k.split(':', 1)[0]
        sell = gd.MATERIALS[base][2] if base in gd.MATERIALS else (gd.KHAS[base][3] if base in gd.KHAS else 0)
        items.append({'key': k, 'base': base, 'n': num, 'cat': cb.bag_cat(k),
                      'name': engine.item_label(base), 'sell': sell,
                      'rar': k.split(':', 1)[1] if ':' in k else ''})
    s['bagitems'] = items
    ks = (set(gd.KHAS) | set(gd.ORBS) | set(gd.TONICS) | set(gd.WISP_FOOD) | set(gd.PLAYER_FOOD)
          | set(gd.CARE) | set(gd.SPECIAL) | set(gd.FURNITURE) | set(gd.MATERIALS) | set(gd.PURE_NAMES)
          | set(gd.BUNDLES) | set(gd.EQUIP_ALL) | set(gd.LEG_SIGIL) | set(gd.EXCLUSIVE))
    cat = {}
    for k in sorted(ks):
        sell = gd.MATERIALS[k][2] if k in gd.MATERIALS else (gd.KHAS[k][3] if k in gd.KHAS else 0)
        cat[k] = {'name': engine.item_label(k), 'sell': sell, 'slot': gd.EQUIP_ALL[k][1] if k in gd.EQUIP_ALL else ''}
    s['cat'] = cat
    s['prices'] = {'house': {str(k): [v[0], int(v[1] / 60), v[2]] for k, v in gd.HOUSE_UP.items()},
                   'nest': {str(k): [v[0], int(v[1] / 60), v[2]] for k, v in gd.NEST_BUILD.items()},
                   'workbench': [gd.WORKBENCH_COST, gd.WORKBENCH_MATS]}
    return s


def _ok(st, **kw):
    kw['snap'] = _snapx(st)
    kw['ok'] = True
    return json.dumps(kw)


def _err(msg):
    return json.dumps({'ok': False, 'err': msg})


# ---------- boot & simpan ----------
def boot(saved):
    os.makedirs('/wh', exist_ok=True)
    engine.STATE_PATH = PATH
    if saved and saved.strip():
        with open(PATH, 'w') as f:
            f.write(saved)
    engine._loaded = False
    engine.load(force=True)
    st = _st()
    return _ok(st, fresh=not st.get('started'))


def dump():
    save()
    with open(PATH) as f:
        return f.read()


def reset():
    try:
        os.remove(PATH)
    except Exception:
        pass
    engine._loaded = False
    engine._db = {'chats': {}}
    st = _st()
    return _ok(st, fresh=True)


def snapshot():
    return _ok(_st())


# ---------- alur utama ----------
def new_game(name):
    st = _st()
    nm = (name or '').strip()[:24] or 'Tamer'
    st['name'] = nm
    cb.cmd_start(st, [], nm)
    save()
    return _ok(st)


def pick_starter(key):
    st = _st()
    out = cb.cmd_starter(st, [key], st['name'])
    save()
    return _ok(st, msgs=_plain(out))


def explore(loc):
    st = _st()
    if loc not in LOCATIONS:
        return _err('Lokasi tidak dikenal')
    before_gold, before_bag = st['gold'], dict(st['bag'])
    before_wild = bool(st.get('pending'))
    before_n = len(st['wisps'])
    out = cw.cmd_explore(st, [loc], st['name'])
    save()
    gained = {}
    for k, v in st['bag'].items():
        d = v - before_bag.get(k, 0)
        if d:
            gained[k] = d
    return _ok(st, msgs=_plain(out), gold=st['gold'] - before_gold, items=gained,
               wild=bool(st.get('pending')) and not before_wild, loc=loc)


def battle_roll():
    st = _st()
    p = st.get('pending')
    if not p:
        return _err('Tidak ada Wisp liar di depanmu')
    if p.get('beaten'):
        return _err('Wisp itu sudah melemah, tangkap dengan Orb')
    w = active_wisp(st)
    if not w:
        return _err('Tidak ada Wisp aktif')
    if w.get('resting'):
        w['resting'] = False
    if not p.get('runes'):
        el = dex_of(w)[2]
        p['runes'] = random.sample(['might', 'swift', 'lucky', 'heal', el], 3)
    save()
    return _ok(st, runes=[{'key': r, 'name': RUNES[r][0], 'desc': RUNES[r][1], 'emoji': RUNE_EMOJI[r]}
                          for r in p['runes']])


def battle_run(idx):
    st = _st()
    p = st.get('pending')
    if not p or not p.get('runes'):
        return _err('Tidak ada pilihan Rune yang aktif')
    if not (1 <= idx <= 3):
        return _err('Pilih rune 1, 2, atau 3')
    rune = p['runes'][idx - 1]
    rar = SPECIES[p['dex']][3]
    sb = cw.synergy_bonuses(st)
    units = []
    for i in range(3):
        wid = st['team'][i]
        ww = wisp_of(st, wid) if wid else None
        if not ww or ww['hp'] <= 0:
            continue
        eb = cw.equip_bonuses(ww)
        el = wisp_elem(ww)
        atk_pct = eb['atk_pct'] + sb['atk_pct'] + (10 if rune == 'might' else 0) + (20 if rune == 'ember' and 'ember' in el else 0)
        hp_pct = eb['hp_pct'] + sb['hp_pct'] + (20 if rune == 'tide' and 'tide' in el else 0)
        crit = 10 + eb['crit_pct'] + sb['crit_pct'] + (10 if rune == 'lucky' else 0) + (15 if rune == 'dusk' and 'dusk' in el else 0)
        regen = eb['regen_pct'] + sb['regen_pct'] + (3 if rune == 'heal' else 0) + (4 if rune == 'bloom' and 'bloom' in el else 0)
        dr = eb['dr_pct'] + sb['dr_pct'] + (15 if rune == 'dawn' and 'dawn' in el else 0)
        maxhp = round(wisp_maxhp(ww) * (1 + hp_pct / 100.0))
        units.append({'i': i, 'w': ww, 'atk': round(wisp_atk(ww) * (1 + atk_pct / 100.0)),
                      'maxhp': maxhp, 'hp': min(ww['hp'], maxhp),
                      'crit': crit, 'regen': regen, 'dr': dr})
    if not units:
        return _err('Tidak ada Wisp yang bisa bertarung')
    ehp = max(1, round(p['hpmax'] * ENEMY_HP_MULT))
    eatk = round(wisp_stats(rar, p['lv'])[1] * ENEMY_ATK_MULT)
    ehp0 = ehp
    steps, rnd = [], 0
    while ehp > 0 and any(u['hp'] > 0 for u in units) and rnd < 60:
        rnd += 1
        for u in units:
            if u['hp'] <= 0 or ehp <= 0:
                continue
            dmg = u['atk'] + random.randint(0, 3)
            crit = random.random() * 100 < u['crit']
            if crit:
                dmg = round(dmg * 1.5)
            ehp -= dmg
            steps.append({'r': rnd, 'side': 'p', 'unit': u['i'], 'dmg': dmg, 'crit': crit,
                          'ehp': max(0, ehp), 'php': [max(0, x['hp']) for x in units]})
        if ehp <= 0:
            break
        alive = [u for u in units if u['hp'] > 0]
        if not alive:
            break
        t = random.choice(alive)
        dmg = round((eatk + random.randint(0, 3)) * (1 - t['dr'] / 100.0))
        crit = random.random() * 100 < 10
        if crit:
            dmg = round(dmg * 1.5)
        t['hp'] -= dmg
        steps.append({'r': rnd, 'side': 'e', 'unit': t['i'], 'dmg': dmg, 'crit': crit,
                      'ehp': max(0, ehp), 'php': [max(0, x['hp']) for x in units]})
        for u in units:
            if u['hp'] > 0 and u['regen'] > 0:
                u['hp'] = min(u['maxhp'], u['hp'] + round(u['maxhp'] * u['regen'] / 100.0))
    win = ehp <= 0
    for u in units:
        u['w']['hp'] = max(0, min(u['maxhp'], u['hp']))
    msgs, gold = [], 0
    if win:
        gold = round((10 + 3 * p['lv']) * random.uniform(0.8, 1.2))
        add_gold(st, gold)
        for u in units:
            gain_aff(st, u['w'], 2)
            u['w']['mood'] = min(100, u['w']['mood'] + 3)
        te, we = 5 + p['lv'], 10 + 6 * p['lv']
        msgs += gain_tamer_exp(st, te)
        for u in units:
            msgs += gain_wisp_exp(u['w'], we if u['i'] == 0 else int(we * 0.5))
        msgs += quest_progress(st, 'win')
        p['hp'] = 0
        p['beaten'] = True
        p['runes'] = None
        p['rune'] = None
    else:
        te, we = 2, int((10 + 6 * p['lv']) / 2)
        msgs += gain_tamer_exp(st, te)
        w0 = active_wisp(st)
        if w0:
            msgs += gain_wisp_exp(w0, we)
        st['pending'] = None
    save()
    return _ok(st, win=win, steps=steps, rounds=rnd, gold=gold, msgs=_plain(msgs),
               units=[{'i': u['i'], 'maxhp': u['maxhp'], 'atk': u['atk']} for u in units],
               ehp0=ehp0, eatk=eatk)


def battle_reroll():
    st = _st()
    p = st.get('pending')
    if not p:
        return _err('Tidak ada pertemuan')
    before = (bool(p.get('rerolled')), st['gold'])
    out = cw.cmd_reroll(st, [], st['name'])
    done = (bool(p.get('rerolled')), st['gold']) != before
    save()
    return _ok(st, done=done, screens=[_parse(r) for r in out],
               runes=[{'key': r, 'name': RUNES[r][0], 'desc': RUNES[r][1], 'emoji': RUNE_EMOJI[r]}
                      for r in (p.get('runes') or [])])


def catch(kind):
    st = _st()
    before = len(st['wisps'])
    out = cw.cmd_orb(st, [kind], st['name'])
    save()
    return _ok(st, caught=len(st['wisps']) > before, msgs=_plain(out))


def flee():
    st = _st()
    out = cw.cmd_flee(st, [], st['name'])
    save()
    return _ok(st, msgs=_plain(out))


def set_team(slot, wid):
    st = _st()
    out = cb.cmd_team(st, [str(slot), str(wid) if wid else 'off'], st['name'])
    save()
    return _ok(st, msgs=_plain(out))


# =====================================================================
# Lapisan layar: semua perintah engine bisa dipanggil dari UI web.
# Teks HTML engine diubah jadi blok terstruktur; emoji dibuang dan
# diganti ikon aset di sisi React (peta nama -> berkas di icons.ts).
# =====================================================================
import html as _html
import gamedata as gd

EMOJI_RE = _re.compile(
    "[" "\U0001F000-\U0001FAFF" "\U00002600-\U000027BF" "\U00002B00-\U00002BFF"
    "\U0001F1E6-\U0001F1FF" "\U00002190-\U000021FF" "\U0000FE0F" "\U0000200D"
    "\U00002300-\U000023FF" "\U000025A0-\U000025FF" "\u2b50\u2b55\u2728\u274c\u2757"
    "\u2764\u2734\u2733\u2705\u274e\u2795\u2796\u27a1\u2b05\u2b06\u2b07" "]+")


def _strip_emoji(s):
    s = EMOJI_RE.sub("", s)
    return _re.sub(r"[ \t]{2,}", " ", s).strip()


def _parts(s):
    """HTML sebaris -> daftar [tebal?, teks] tanpa emoji.

    Spasi di tepi potongan TIDAK dibuang, supaya kata tidak menempel saat potongan
    tebal/miring digabung lagi di UI ("satu <b>Bite</b> dengan" tetap punya spasi).
    """
    out = []
    pending = []
    for chunk in _re.split(r"(<b>.*?</b>|<i>.*?</i>)", s or ""):
        if not chunk:
            continue
        bold = False
        if chunk.startswith("<b>") and chunk.endswith("</b>"):
            bold, chunk = True, chunk[3:-4]
        elif chunk.startswith("<i>") and chunk.endswith("</i>"):
            chunk = chunk[3:-4]
        txt = _html.unescape(_re.sub(r"</?[a-z]+>", "", chunk))
        txt = _re.sub(r"[ \t]{2,}", " ", EMOJI_RE.sub("", txt))
        if txt.strip():
            out.append([bold, txt])
        elif txt and out:
            # potongan yang isinya hanya spasi: tempelkan ke potongan sebelumnya
            out[-1][1] += txt
        elif txt:
            pending.append(txt)
    if pending and out:
        out[0][1] = "".join(pending) + out[0][1]
    # rapikan hanya di ujung awal dan akhir kalimat
    if out:
        out[0][1] = out[0][1].lstrip()
        out[-1][1] = out[-1][1].rstrip()
    return out


DECOR_CHARS = set("\u2550\u2500\u2501\u25aa\u25ab\u25cf\u25cb\u25c6\u25c7\u25a0\u25a1\u2726\u2727\u00b7\u2022-=\u2501")
MARK_SUB = _re.compile(r"<b>\s*\u21b3\s*</b>")
MARK_ROW = _re.compile(r"<b>\s*\u203a\s*</b>")
TITLE_RE = _re.compile(r"<b>(.+?)</b>\s*[\u2013\u2014-]")
BULLETS = "\u203a\u00bb\u2022\u25b8>"
SUBS = "\u21b3\u2514\u25e6"


def _decor(s):
    return bool(s) and all(ch in DECOR_CHARS or ch.isspace() for ch in s)


def _vis(s):
    """Teks yang benar-benar terlihat: HTML dibuang, emoji dibuang."""
    return _strip_emoji(_re.sub(r"<[^>]+>", "", s or "")).strip()


def _parse(r):
    """Parser toleran untuk teks template engine.

    Aturannya sederhana: tidak ada baris berisi yang dibuang. Baris yang tidak cocok
    dengan penanda apa pun tetap masuk sebagai baris teks biasa, jadi perintah baru
    tidak pernah tampil sebagai teks acak yang berantakan atau hilang.
    """
    text = r.get("text") if isinstance(r, dict) else str(r)
    kb = (r.get("kb") if isinstance(r, dict) else None) or []
    title = ""
    tips = []
    blocks = []
    cur = None
    tips_next = False

    def newblock(t=None):
        b = {"title": t or [], "rows": []}
        blocks.append(b)
        return b

    for raw in (text or "").split("\n"):
        line = raw.rstrip()
        if not line.strip():
            continue
        line = MARK_SUB.sub("\u21b3", line)
        line = MARK_ROW.sub("\u203a", line)
        s = line.strip()
        vis = _vis(s)
        if not vis or _decor(vis):
            # garis titik-titik adalah pemisah tips: baris sesudahnya adalah tips
            if _re.fullmatch(r"[\u00b7\s]+", vis or ""):
                tips_next = True
            continue
        if "WISPHAVEN" in vis.upper() and len(vis) < 40:
            continue
        m = TITLE_RE.search(s)
        if m and not title:
            title = _vis(m.group(1))
            continue
        if tips_next or s.startswith("\U0001F4A1"):
            tips.extend(_parts(s))
            tips_next = False
            continue
        if s[0] in "\u2726\u2727\u25c6\u25c7\u25a0\u25a1\u25b6":
            cur = newblock(_parts(s[1:].strip()))
            continue
        if s[0] in BULLETS:
            if cur is None:
                cur = newblock()
            cur["rows"].append({"t": _parts(s[1:].strip()), "subs": [], "kind": "row"})
            continue
        indent = len(line) - len(line.lstrip())
        if s[0] in SUBS or indent >= 9:
            body = s[1:].strip() if s[0] in SUBS else s
            if cur and cur["rows"]:
                cur["rows"][-1]["subs"].append(_parts(body))
                continue
        if cur is None:
            cur = newblock()
        cur["rows"].append({"t": _parts(s), "subs": [], "kind": "plain" if indent < 5 else "row"})

    if not blocks and vis:
        # pengaman terakhir: jangan pernah mengembalikan layar kosong
        newblock().setdefault("rows", []).append({"t": _parts(text or ""), "subs": [], "kind": "plain"})

    buttons = []
    for row in kb:
        line = []
        for btn in row:
            label = btn[0] if isinstance(btn, (list, tuple)) else str(btn)
            cb = btn[1] if isinstance(btn, (list, tuple)) and len(btn) > 1 else ""
            if cb.split(" ")[0] in NATIVE_CB:
                # aksi ini sudah punya UI native di web (peta, pertemuan, battle);
                # tombol versi Telegram-nya disembunyikan supaya tidak jadi jalan buntu.
                continue
            line.append({"label": _strip_emoji(_re.sub(r"<[^>]+>", "", label)), "cb": cb})
        if line:
            buttons.append(line)
    return {"title": title, "blocks": blocks, "tips": tips, "buttons": buttons}


def _dispatch(st, cmd, args, title=None, icon=None):
    tg = st["name"]
    a = list(args or [])
    if cmd in ("profile",):
        return cb.cmd_profile(st, a, tg)
    if cmd == "bag":
        return cb.cmd_bag(st, a, tg)
    if cmd == "name":
        return cb.cmd_name(st, a, tg)
    if cmd == "daily":
        return cb.cmd_daily(st, a, tg)
    if cmd == "quest":
        return cb.cmd_quest(st, a, tg)
    if cmd == "badge":
        return cbd.cmd_badge(st, a, tg)
    if cmd == "revoke":
        return cbd.cmd_revoke(st, a, tg)
    if cmd == "wisp":
        return cb.cmd_wisp(st, a, tg)
    if cmd == "wispinfo":
        return cb.cmd_wispinfo(st, a, tg)
    if cmd == "team":
        return cb.cmd_team(st, a, tg)
    if cmd == "release":
        return cb.cmd_release(st, a, tg)
    if cmd == "pack":
        return cb.cmd_pack(st, a, tg)
    if cmd == "menu":
        return cb.cmd_menu(st, a, tg)
    if cmd == "help":
        return cb.cmd_help(st, a, tg)
    if cmd == "rumah":
        return ch.cmd_rumah(st, a, tg)
    if cmd == "play":
        return ch.cmd_play(st, a, tg)
    if cmd == "rest":
        return ch.cmd_rest(st, a, tg)
    if cmd == "furnish":
        return ch.cmd_furnish(st, a, tg)
    if cmd == "nest":
        return ch.cmd_nest(st, a, tg)
    if cmd == "breed":
        return ch.cmd_breed(st, a, tg)
    if cmd == "workbench":
        return ch.cmd_workbench(st, a, tg)
    if cmd == "mix":
        return ch.cmd_mix(st, a, tg)
    if cmd == "toko":
        return ct.cmd_toko(st, a, tg)
    if cmd in gd.SHOPS:
        return ct.cmd_shop(st, a, tg, cmd)
    if cmd == "equipment":
        return ct.cmd_equipment(st, a, tg)
    if cmd == "equip":
        return ct.cmd_equip(st, a, tg)
    if cmd == "unequip":
        return ct.cmd_unequip(st, a, tg)
    if cmd == "use":
        return ct.cmd_use(st, a, tg)
    if cmd == "give":
        return ct.cmd_give(st, a, tg)
    if cmd == "sell":
        return ct.cmd_sell(st, a, tg)
    if cmd == "notif":
        return ct.cmd_notif(st, a, tg)
    if cmd == "bazaar":
        return [ct.bazaar_view(st)]
    if cmd in ("explore", "battle", "flee", "orbmenu", "orb", "reroll", "rune"):
        return [engine.reply(engine.rej("Aksi ini ada di layar utama",
                                        tips="Buka dari peta (Jelajah) atau dari kartu pertemuan."))]
    if cmd == "ya":
        return engine.run_confirmation(st, a, True, lambda c, x, t=None, i=None: _dispatch(st, c, x))
    if cmd == "tidak":
        return engine.run_confirmation(st, a, False, lambda c, x, t=None, i=None: _dispatch(st, c, x))
    return [engine.reply(engine.rej("Perintah tidak dikenal: %s" % _html.escape(cmd)))]


def screen(cmdstr):
    """Jalankan satu perintah engine dan kembalikan layar terstruktur."""
    st = _st()
    text = (cmdstr or "").strip()
    if text.startswith("cmd:"):
        text = text[4:]
    bits = text.split()
    if not bits:
        return _err("Perintah kosong")
    out = _dispatch(st, bits[0].lower(), bits[1:])
    save()
    return json.dumps({"ok": True, "screens": [_parse(r) for r in out], "snap": _snapx(st)})
