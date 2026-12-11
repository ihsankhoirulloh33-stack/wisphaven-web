import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { D } from './data';
import { Icon, IconFor, Sprite, Bar, rl, A2, stripEmoji } from './art';
import { api, bootEngine } from './engine';
import { loadSave, saveSave, clearSave } from './store';
const BADGES = [
    { name: 'First Catch', slug: 'firstcatch' }, { name: 'Dex 10', slug: 'dex10' }, { name: 'Dex 25', slug: 'dex25' },
    { name: 'Dex 52', slug: 'dex52' }, { name: 'Element Master', slug: 'elementmaster' }, { name: 'Shiny Hunter', slug: 'shinyhunter' },
    { name: 'Legendary Tamer', slug: 'legendarytamer' }, { name: 'Home Sweet Home', slug: 'homesweethome' },
    { name: 'Breeder', slug: 'breeder' }, { name: 'Max Tamer', slug: 'maxtamer' }, { name: 'Max Wisp', slug: 'maxwisp' }
];
const ORBS = [['clay', 'Clay', 'clayorb'], ['silver', 'Silver', 'silverorb'], ['gold', 'Gold', 'goldorb'], ['aura', 'Aura', 'emberorb']];
const WILD = ['meadow', 'forest', 'ember', 'shore', 'cave', 'ridge', 'ruins'];
function Boot({ stage, secs }) {
    return (_jsxs("div", { className: "boot", children: [_jsx("div", { className: "boot-logo", children: _jsx("b", { children: "WISPHAVEN" }) }), _jsx("div", { className: "boot-sub", children: "Misty Haven Valley" }), _jsx("div", { className: "boot-track", children: _jsx("i", { style: { width: stage.pct + '%' } }) }), _jsxs("div", { className: "boot-row", children: [_jsxs("span", { children: [stage.label, "\u2026"] }), _jsxs("span", { children: [stage.pct, "%"] })] }), _jsx("div", { className: "boot-note", children: "Mesin game (Python asli) dimuat sekali di browser. Buka pertama \u00B110\u201315 detik di HP, berikutnya \u00B13 detik." }), _jsxs("div", { className: "boot-secs", children: [secs, "s"] })] }));
}
function Sheet({ screens, onClose, onCmd, busy }) {
    return (_jsx("div", { className: "sheet-wrap", onClick: onClose, children: _jsxs("div", { className: "sheet", onClick: (e) => e.stopPropagation(), children: [_jsxs("div", { className: "sheet-top", children: [_jsx("b", { children: screens[0] && screens[0].title ? screens[0].title : 'WispHaven' }), _jsx("button", { type: "button", className: "x", onClick: onClose, children: "Tutup" })] }), _jsx("div", { className: "sheet-body", children: screens.map((sc, i) => (_jsxs("div", { children: [sc.blocks.map((b, o) => (_jsxs("div", { className: "card", children: [b.title.length > 0 && (_jsxs("h3", { children: [_jsx(IconFor, { t: b.title.map((d) => d[1]).join(''), s: 22 }), ' ', b.title.map((d, u) => (d[0] ? _jsx("b", { children: d[1] }, u) : _jsx("span", { children: d[1] }, u)))] })), b.rows.map((r, u) => r.kind === 'plain' ? (_jsxs("div", { className: "splain", children: [r.t.map((p, h) => (p[0] ? _jsx("b", { children: p[1] }, h) : _jsx("span", { children: p[1] }, h))), r.subs.map((p, h) => (_jsx("div", { className: "dim sub", children: p.map((m, y) => (m[0] ? _jsx("b", { children: m[1] }, y) : _jsx("span", { children: m[1] }, y))) }, h)))] }, u)) : (_jsxs("div", { className: "srow", children: [_jsx(IconFor, { t: r.t.map((p) => p[1]).join(''), s: 20 }), _jsxs("div", { children: [_jsx("div", { children: r.t.map((p, h) => (p[0] ? _jsx("b", { children: p[1] }, h) : _jsx("span", { children: p[1] }, h))) }), r.subs.map((p, h) => (_jsxs("div", { className: "dim sub", children: [_jsx(IconFor, { t: p.map((m) => m[1]).join(''), s: 16 }), ' ', p.map((m, y) => (m[0] ? _jsx("b", { children: m[1] }, y) : _jsx("span", { children: m[1] }, y)))] }, h)))] })] }, u)))] }, o))), sc.tips.length > 0 && (_jsx("div", { className: "tips", children: sc.tips.map((t, o) => (t[0] ? _jsx("b", { children: t[1] }, o) : _jsx("span", { children: t[1] }, o))) })), sc.buttons.length > 0 && (_jsx("div", { className: "kb", children: sc.buttons.map((row, o) => (_jsx("div", { className: "kbrow", children: row.map((b, u) => (_jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => onCmd(b.cb), children: [_jsx(IconFor, { t: b.label, s: 18 }), " ", b.label] }, u))) }, o))) }))] }, i))) })] }) }));
}
export default function App() {
    const [save] = useState(() => loadSave());
    const [stage, setStage] = useState({ pct: 0, label: 'memulai' });
    const [secs, setSecs] = useState(0);
    const [ready, setReady] = useState(false);
    const [snap, setSnap] = useState(null);
    const [tab, setTab] = useState('map');
    const [cut, setCut] = useState(null);
    const [walking, setWalking] = useState(false);
    const [dx, setDx] = useState(240);
    const [loc, setLoc] = useState('meadow');
    const [log, setLog] = useState([]);
    const [runes, setRunes] = useState(null);
    const [battle, setBattle] = useState(null);
    const [busy, setBusy] = useState(false);
    const [theme, setTheme] = useState(() => { try {
        return localStorage.getItem('whw.theme') || 'dark';
    }
    catch {
        return 'dark';
    } });
    const [nameIn, setNameIn] = useState('');
    const [selWisp, setSelWisp] = useState(0);
    const [screens, setScreens] = useState(null);
    const [notifOpen, setNotifOpen] = useState(false);
    const [histOpen, setHistOpen] = useState(false);
    const [notifPerm, setNotifPerm] = useState(() => { try {
        return typeof Notification !== 'undefined' ? Notification.permission : 'unsupported';
    }
    catch {
        return 'unsupported';
    } });
    const noticesSeen = useRef(0);
    const [qty, setQty] = useState(1);
    const [bagCat, setBagCat] = useState(1);
    const [bagSel, setBagSel] = useState(null);
    const [shopSel, setShopSel] = useState(null);
    const [booted, setBooted] = useState(false);
    const tParam = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('t') || '' : '';
    const logRef = useRef(null);
    const stageRef = useRef(null);
    const push = (m) => {
        const arr = (Array.isArray(m) ? m : [m]).map((x) => stripEmoji(typeof x === 'string' ? x : String(x || ''))).filter(Boolean);
        if (arr.length)
            setLog((l) => [...l, ...arr].slice(-40));
    };
    useEffect(() => {
        if (booted)
            return;
        let alive = true;
        const t0 = Date.now();
        const timer = setInterval(() => { if (alive)
            setSecs(Math.round((Date.now() - t0) / 100) / 10); }, 100);
        (async () => {
            try {
                await bootEngine((s) => { if (alive)
                    setStage(s); });
                const r = api.boot(save);
                if (!alive)
                    return;
                setSnap(r.snap);
                setReady(true);
                setStage({ pct: 100, label: 'siap' });
                push(save ? 'Save dimuat.' : 'Selamat datang di Misty Haven Valley.');
            }
            catch (e) {
                setStage({ pct: 100, label: 'gagal memuat: ' + (e && e.message ? e.message : e) });
            }
            finally {
                clearInterval(timer);
                if (alive)
                    setBooted(true);
            }
        })();
        return () => { alive = false; };
    }, [booted]);
    useEffect(() => { if (logRef.current)
        logRef.current.scrollTop = logRef.current.scrollHeight; }, [log]);
    useEffect(() => { noticesSeen.current = snap && snap.notices ? snap.notices.length : 0; }, [snap]);
    useEffect(() => {
        if (!ready || !snap)
            return;
        const poll = setInterval(async () => {
            if (document.visibilityState === 'visible')
                return;
            try {
                const r = await api.snapshot();
                const ns = (r && r.snap && r.snap.notices) || [];
                if (ns.length > noticesSeen.current) {
                    const fresh = ns.slice(noticesSeen.current);
                    noticesSeen.current = ns.length;
                    for (const n of fresh)
                        await notify(n.title, n.body);
                }
            }
            catch { /* abaikan */ }
        }, 60000);
        const onVis = () => { if (document.visibilityState === 'visible')
            run(() => api.snapshot()); };
        document.addEventListener('visibilitychange', onVis);
        return () => { clearInterval(poll); document.removeEventListener('visibilitychange', onVis); };
    }, [ready, !!snap]);
    useEffect(() => {
        document.body.style.background = theme === 'light' ? '#f5f2fb' : '#12101c';
        try {
            localStorage.setItem('whw.theme', theme);
        }
        catch { /* abaikan */ }
    }, [theme]);
    useEffect(() => {
        if (!ready || !snap)
            return;
        const t = setTimeout(() => {
            try {
                const dump = api.dump();
                if (saveSave(dump)) { /* tersimpan */ }
            }
            catch { /* abaikan */ }
        }, 700);
        return () => clearTimeout(t);
    }, [snap, ready]);
    useEffect(() => {
        if (!battle || battle.done)
            return;
        const t = setTimeout(() => {
            const i = battle.i + 1;
            if (i >= battle.steps.length) {
                setBattle({ ...battle, done: true });
                const p = snap.pending;
                setCut({
                    art: WILD.includes(loc) ? loc : 'meadow',
                    sprite: p ? { dex: p.dex, shiny: p.shiny } : null,
                    gold: (battle.win && battle.gold) || 0,
                    lines: battle.win
                        ? ['Pertarungan dimenangkan!', p ? p.name + ' melemah, siap ditangkap.' : 'Lawan mundur.']
                        : ['Kamu kalah kali ini.', 'Wisp liar kabur ke semak.']
                });
                return;
            }
            const s = battle.steps[i];
            setBattle({ ...battle, i, php: s.php, ehp: s.ehp, hit: s.side === 'e' ? 'e' + s.unit : 'p' + s.unit, pop: s.dmg, popSide: s.side, popCrit: s.crit });
        }, battle.i < 0 ? 250 : 520);
        return () => clearTimeout(t);
    }, [battle]);
    const notify = async (title, body) => {
        if (typeof Notification === 'undefined' || Notification.permission !== 'granted')
            return;
        try {
            const reg = await navigator.serviceWorker.getRegistration();
            if (reg && reg.showNotification) {
                await reg.showNotification(title, { body, icon: A2 + 'menu/notify.png', badge: A2 + 'menu/notify.png' });
                return;
            }
        }
        catch { /* lanjut ke Notification biasa */ }
        try {
            new Notification(title, { body });
        }
        catch { /* abaikan */ }
    };
    const run = async (f, after) => {
        if (busy)
            return;
        setBusy(true);
        try {
            const r = await f();
            if (r && r.snap)
                setSnap(r.snap);
            if (r && r.err)
                push(r.err);
            if (r && r.msgs)
                push(r.msgs);
            if (after)
                after(r);
            return r;
        }
        catch (e) {
            push(e && e.message ? e.message : e);
        }
        finally {
            setBusy(false);
        }
    };
    const cmd = (c) => run(() => {
        const r = api.screen(c);
        setScreens(r.screens);
        return r;
    });
    if (!booted || !ready)
        return _jsx(Boot, { stage: stage, secs: secs });
    if (!snap)
        return _jsx("div", { className: "card", children: "Engine siap, tapi state tidak terbaca." });
    const isNight = tParam ? tParam === 'night' : snap.night;
    const art = (a) => `url(${A2}scene/port/${a}_${isNight ? 'night' : 'day'}.png)`;
    const art2 = (a) => `url(${A2}scene/port/${a}_${isNight ? 'night' : 'day'}.png), url(${A2}scene/${a}_${isNight ? 'night' : 'day'}.png)`;
    const showAll = (() => { try {
        return new URLSearchParams(location.search).has('all');
    }
    catch {
        return false;
    } })();
    const unlocked = (k) => showAll || (snap.locs || []).includes(k);
    const isWild = (k) => WILD.includes(k);
    const nmOf = (k) => (snap.cat && snap.cat[k] && snap.cat[k].name ? stripEmoji(snap.cat[k].name) : stripEmoji(k));
    const orbCount = (k) => (k === 'aura' ? snap.bag[(snap.pending ? snap.pending.elem : 'ember') + 'orb'] || 0 : snap.bag[k + 'orb'] || 0);
    const me = snap.wisps.find((w) => w.id === selWisp) || snap.wisps[0];
    const team = snap.team || [];
    const pending = snap.pending;
    const startGame = async (n) => { await run(() => api.newGame(n || 'Tamer')); setTab('map'); };
    const pickStart = async (k) => { await run(() => api.pickStarter(k)); };
    if (!snap.started || !snap.chosen) {
        const starters = [[9, 'pondling'], [22, 'fledge'], [2, 'kindlet']];
        return (_jsxs("div", { className: "app", "data-theme": theme, children: [_jsxs("div", { className: "hero", children: [_jsx("div", { className: "logo", children: _jsx("b", { children: "WISPHAVEN" }) }), _jsx("div", { className: "tag", children: "Misty Haven Valley" }), _jsxs("div", { className: "hero-art", children: [_jsx(Sprite, { dex: 9, size: 96 }), _jsx(Sprite, { dex: 22, size: 96 }), _jsx(Sprite, { dex: 2, size: 96 })] }), _jsx("p", { className: "story", children: "Kabut tipis turun di lembah. Lentera tua berkedip, dan dari balik semak seekor Wisp kecil mengintip." })] }), snap.started ? (_jsxs("div", { className: "card", children: [_jsxs("h3", { children: [_jsx(Icon, { n: "menu/team.png", s: 22 }), " Pilih Wisp pertamamu"] }), _jsx("div", { className: "dim", children: "Gratis \u00B7 Lv3 \u00B7 Affection 20 \u00B7 Mood 60" }), _jsx("div", { className: "starters", children: starters.map(([dex, key]) => (_jsxs("button", { type: "button", className: "starter", disabled: busy, onClick: () => pickStart(key), children: [_jsx(Sprite, { dex: dex, size: 72 }), _jsx("b", { children: D.SPECIES[String(dex)][0] }), _jsxs("span", { children: [_jsx(Icon, { n: 'elem/' + D.SPECIES[String(dex)][2] + '.png', s: 16 }), " ", D.SPECIES[String(dex)][2], " \u00B7 ", rl(D.SPECIES[String(dex)][3])] })] }, key))) })] })) : (_jsxs("div", { className: "card", children: [_jsxs("h3", { children: [_jsx(Icon, { n: "menu/profile.png", s: 22 }), " Nama Tamer"] }), _jsx("input", { className: "in", value: nameIn, maxLength: 24, placeholder: "Nama Tamer", onChange: (e) => setNameIn(e.target.value), onKeyDown: (e) => { if (e.key === 'Enter')
                                startGame(nameIn.trim()); } }), _jsx("div", { className: "dim", children: "Dipakai di profil dan sapaan. Maksimal 24 huruf." })] })), _jsx("div", { className: "bar-bottom", children: snap.started
                        ? _jsx("div", { className: "hint", children: "Ketuk salah satu Wisp di atas" })
                        : _jsx("button", { type: "button", className: "btn primary wide", disabled: !nameIn.trim() || busy, onClick: () => startGame(nameIn.trim()), children: "Mulai" }) })] }));
    }
    const NODES = [
        { k: 'home', x: 46, label: 'Rumah', art: 'home' },
        { k: 'town', x: 20, label: 'Pasar', art: 'town' },
        { k: 'meadow', x: 54, label: 'Meadow Path', art: 'meadow' },
        { k: 'forest', x: 22, label: 'Whisper Forest', art: 'forest' },
        { k: 'ember', x: 58, label: 'Ember Crater', art: 'ember' },
        { k: 'shore', x: 24, label: 'Tide Shore', art: 'shore' },
        { k: 'cave', x: 56, label: 'Echo Cave', art: 'cave' },
        { k: 'ridge', x: 24, label: 'Dawn Ridge', art: 'ridge' },
        { k: 'ruins', x: 54, label: 'Forgotten Ruins', art: 'ruins' }
    ];
    const openLoc = (k) => {
        if (k === 'home' || k === 'town') {
            setTab(k);
            return;
        }
        if (!unlocked(k)) {
            push('Lokasi ini belum terbuka. Naikkan level Tamer dulu.');
            return;
        }
        setLoc(k);
        setTab(k);
    };
    const MapTab = () => {
        const h = NODES.length * 118;
        const nodes = NODES.map((n, i) => ({ ...n, y: 70 + i * 118, locked: isWild(n.k) && !unlocked(n.k) }));
        return (_jsxs("div", { className: "mapwrap", children: [_jsx("div", { className: "mapsky" }), _jsxs("div", { className: "map", style: { height: h }, children: [_jsx("svg", { className: "trail", viewBox: `0 0 100 ${h}`, preserveAspectRatio: "none", children: nodes.slice(1).map((n, i) => {
                                const p = nodes[i];
                                return _jsx("line", { x1: p.x, y1: p.y, x2: n.x, y2: n.y, strokeDasharray: "2 3", strokeWidth: "1.1" }, n.k);
                            }) }), nodes.map((n, i) => (_jsxs("button", { type: "button", className: 'node' + (n.locked ? ' locked' : '') + (i === 0 ? ' first' : ''), style: { left: n.x + '%', top: n.y }, onClick: () => openLoc(n.k), children: [_jsx("span", { className: "nodepic", style: { backgroundImage: art(n.art) } }), _jsx("span", { className: "nodelabel", children: n.label }), n.locked && _jsx("span", { className: "nodelock", children: _jsx(Icon, { n: "status/lock.png", s: 16 }) }), !n.locked && n.k === 'home' && _jsx("span", { className: "nodetag", children: snap.house.lv >= 1 ? 'Lv' + snap.house.lv : '' })] }, n.k)))] })] }));
    };
    const Cut = () => cut ? (_jsxs("div", { className: "cut", onClick: () => setCut(null), children: [_jsxs("div", { className: "cut-scene", style: { backgroundImage: art2(cut.art) }, children: [cut.sprite && _jsx("div", { className: "cut-spr", children: _jsx(Sprite, { dex: cut.sprite.dex, shiny: cut.sprite.shiny, size: 92 }) }), cut.gold ? _jsx("div", { className: 'cut-gold' + (cut.gold < 0 ? ' minus' : ''), children: cut.gold > 0 ? '+' + cut.gold + ' G' : cut.gold + ' G' }) : null] }), _jsxs("div", { className: "cut-box", children: [cut.lines.map((l, i) => _jsx("div", { className: "cut-line", style: { animationDelay: i * 0.35 + 's' }, children: l }, i)), _jsx("div", { className: "cut-tap", children: "ketuk untuk lanjut" })] })] })) : null;
    const doExplore = () => run(() => api.explore(loc), (r) => {
        const w = stageRef.current ? stageRef.current.clientWidth : 380;
        setDx(Math.max(40, Math.round(w * 0.84 - 78)));
        setWalking(true);
        setTimeout(() => setWalking(false), 1220);
        const show = (c) => setTimeout(() => setCut(c), 1240);
        const a = isWild(loc) ? loc : 'meadow';
        if (r.wild)
            show({ art: a, sprite: r.snap && r.snap.pending ? { dex: r.snap.pending.dex, shiny: r.snap.pending.shiny } : null, lines: ['Kamu menyusuri ' + D.LOCATIONS[loc][0] + '.', 'Wisp liar muncul dari balik semak!'] });
        else if (r.gold)
            show({ art: a, gold: r.gold, lines: ['Jejakmu membawa hasil.', '+' + r.gold + ' Gold masuk kantong.'] });
        else if (r.items && Object.keys(r.items).length)
            show({ art: a, lines: ['Kamu menemukan sesuatu.', Object.keys(r.items).map((k) => nmOf(k) + ' x' + r.items[k]).join(', ')] });
        else
            show({ art: a, lines: ['Kamu menyusuri ' + D.LOCATIONS[loc][0] + '.', 'Tidak ada apa-apa kali ini.'] });
    });
    const doBattleRoll = () => run(() => api.battleRoll(), (r) => { if (r.runes)
        setRunes(r.runes); });
    const doBattleRun = (i) => run(() => api.battleRun(i), (r) => {
        if (!r.steps)
            return;
        setRunes(null);
        const hp = team.map((t) => (t ? t.hp : 0));
        setBattle({ steps: r.steps, i: -1, php: hp, ehp: r.ehp0, units: r.units, ehp0: r.ehp0, win: r.win, done: false, msgs: r.msgs, gold: r.gold });
    });
    const doReroll = () => run(() => api.battleReroll(), (r) => {
        if (r && r.runes && r.runes.length)
            setRunes(r.runes);
        if (r && r.done === false && r.screens && r.screens.length)
            setScreens(r.screens);
    });
    const doCatch = (kind) => run(() => api.catchWisp(kind), (r) => {
        if (r.caught)
            setCut({
                art: isWild(loc) ? loc : 'meadow',
                sprite: r.snap && r.snap.wisps && r.snap.wisps.length ? r.snap.wisps[r.snap.wisps.length - 1] : null,
                lines: ['Orb melayang... dan mengunci.', 'Wisp baru masuk timmu!']
            });
    });
    const doFlee = () => run(() => api.flee());
    const buyItem = (shopKey, itemKey, item, n = 1) => run(() => {
        const r = api.screen(shopKey + ' buy ' + itemKey + ' ' + n);
        setScreens(r.screens);
        if (/berhasil/i.test(JSON.stringify(r.screens))) {
            const nm = snap.cat && snap.cat[itemKey] ? snap.cat[itemKey].name : itemKey;
            setCut({ art: 'town', gold: item && item.price ? -item.price : 0, lines: ['Kamu mampir ke ' + shopKey + '.', stripEmoji(nm) + ' masuk tas.'] });
        }
        return r;
    });
    const BattleCard = () => {
        const units = battle.units || [];
        const php = battle.php || [];
        return (_jsxs("div", { className: "card battle", children: [_jsxs("div", { className: "bhead", children: [_jsxs("span", { children: [_jsx(Icon, { n: "menu/battle.png", s: 20 }), " Pertarungan"] }), _jsxs("span", { className: "dim", children: ["Ronde ", battle.steps[Math.max(0, battle.i)]?.r || 0] })] }), _jsxs("div", { className: "arena", children: [_jsx("div", { className: "side", children: team.map((w, i) => {
                                const u = units.find((x) => x.i === i);
                                const hp = php[i] != null ? php[i] : (w ? w.hp : 0);
                                if (!w)
                                    return _jsxs("div", { className: "unit empty", children: ["Slot ", i + 1] }, i);
                                return (_jsxs("div", { className: 'unit' + (hp <= 0 ? ' dead' : '') + (battle.hit === 'p' + i ? ' hit' : ''), children: [_jsx(Sprite, { dex: w.dex, shiny: w.shiny, size: 52, flip: true }), _jsxs("div", { className: "uname", children: [w.name, " ", _jsxs("span", { className: "dim", children: ["Lv", w.lv] })] }), _jsx(Bar, { v: hp, max: u ? u.maxhp : w.maxhp }), _jsxs("div", { className: "uhp", children: [_jsx(Icon, { n: "status/hp.png", s: 14 }), " ", hp, "/", u ? u.maxhp : w.maxhp] }), battle.hit === 'p' + i && _jsxs("div", { className: "pop", children: ["-", battle.pop] })] }, i));
                            }) }), _jsx("div", { className: "vs", children: "VS" }), _jsx("div", { className: "side right", children: _jsxs("div", { className: 'unit foe' + (battle.ehp <= 0 ? ' dead' : '') + (battle.hit === 'e0' ? ' hit' : ''), children: [_jsx(Sprite, { dex: pending.dex, shiny: pending.shiny, size: 64 }), _jsxs("div", { className: "uname", children: [pending.name, " ", _jsxs("span", { className: "dim", children: ["Lv", pending.lv] })] }), _jsx(Bar, { v: battle.ehp, max: battle.ehp0 }), _jsxs("div", { className: "uhp", children: [_jsx(Icon, { n: "status/hp.png", s: 14 }), " ", battle.ehp, "/", battle.ehp0] }), battle.hit === 'e0' && _jsxs("div", { className: "pop", children: ["-", battle.pop, battle.popCrit ? '!' : ''] })] }) })] }), battle.done && _jsx("div", { className: 'res ' + (battle.win ? 'win' : 'lose'), children: battle.win ? 'Menang! ' + pending.name + ' melemah dan masih bisa ditangkap.' : 'Kalah. ' + pending.name + ' kabur.' }), battle.done && battle.msgs && battle.msgs.slice(0, 4).map((m, i) => _jsx("div", { className: "dim", children: stripEmoji(m) }, i))] }));
    };
    const EncounterCard = () => (_jsxs("div", { className: "card enc", children: [_jsxs("div", { className: "erow", children: [_jsx(Sprite, { dex: pending.dex, shiny: pending.shiny, size: 88 }), _jsxs("div", { children: [_jsx("div", { className: "ename", children: _jsx("b", { children: pending.name }) }), _jsxs("div", { className: "dim", children: [_jsx(Icon, { n: 'elem/' + pending.elem + '.png', s: 16 }), " ", pending.elem, " \u00B7 ", _jsx(Icon, { n: 'rar/' + pending.rarity + '.png', s: 16 }), " ", rl(pending.rarity), " \u00B7 Lv", pending.lv] }), _jsx(Bar, { v: pending.hp, max: pending.hpmax }), _jsxs("div", { className: "uhp", children: [_jsx(Icon, { n: "status/hp.png", s: 14 }), " ", pending.hp, "/", pending.hpmax] }), pending.beaten && _jsx("div", { className: "tagline", children: "Sudah melemah. Tangkap dengan Orb." })] })] }), runes && (_jsxs("div", { className: "runes", children: [runes.map((r, i) => (_jsxs("button", { type: "button", className: "btn rune", disabled: busy, onClick: () => doBattleRun(i + 1), children: [_jsxs("b", { children: [_jsx(Icon, { n: 'rune/' + r.key + '.png', s: 22 }), " ", r.name] }), _jsx("small", { children: r.desc })] }, r.key))), _jsxs("button", { type: "button", className: "btn rune reroll", disabled: busy, onClick: doReroll, children: [_jsxs("b", { children: [_jsx(Icon, { n: "menu/reroll.png", s: 22 }), " Reroll"] }), _jsx("small", { children: pending.rerolled ? '50 G' : 'Gratis' })] })] }))] }));
    const PlaceBanner = ({ loc: l, sub }) => (_jsx("div", { className: "pban", style: { backgroundImage: art(l) }, children: _jsxs("span", { className: "pban-in", children: [_jsx(Icon, { n: l === 'town' ? 'menu/shop.png' : l === 'home' ? 'menu/home.png' : 'loc/' + l + '.png', s: 20 }), ' ', (D.LOCATIONS[l] && D.LOCATIONS[l][0]) || { town: 'Pasar', home: 'Rumah' }[l] || l, _jsx("small", { children: sub })] }) }));
    const StageTab = () => (_jsxs("div", { className: "stageview", children: [_jsxs("div", { className: "stage", ref: stageRef, style: { backgroundImage: art2(loc) }, children: [_jsxs("div", { className: "stage-hud", children: [_jsxs("button", { type: "button", className: "chipbtn", onClick: () => setTab('map'), children: [_jsx(Icon, { n: "menu/back.png", s: 16 }), " Peta"] }), _jsxs("span", { className: "chipname", children: [_jsx(Icon, { n: 'loc/' + loc + '.png', s: 18 }), " ", D.LOCATIONS[loc][0]] })] }), _jsx("div", { className: 'walker' + (walking ? ' go' : ''), style: { ['--dx']: dx + 'px' }, children: _jsx("span", { className: "walkbob", children: _jsx(Sprite, { dex: (team[0] && team[0].dex) || 1, shiny: team[0] && team[0].shiny, size: 78, flip: true }) }) }), _jsx("div", { className: "stage-log", children: log.slice(-2).map((m, i) => _jsx("div", { children: m }, i)) })] }), battle ? _jsx("div", { className: "stage-panel", children: _jsx(BattleCard, {}) }) : pending ? _jsx("div", { className: "stage-panel", children: _jsx(EncounterCard, {}) }) : null] }));
    const WispTab = () => (_jsxs("div", { children: [_jsx("div", { className: "list", children: snap.wisps.map((w) => (_jsxs("button", { type: "button", className: 'wcard' + (me && w.id === me.id ? ' on' : ''), style: { borderImageSource: `url(${A2}ui/frame_${w.rarity}.png)` }, onClick: () => setSelWisp(w.id), children: [_jsx(Sprite, { dex: w.dex, shiny: w.shiny, size: 56 }), _jsxs("div", { className: "winfo", children: [_jsxs("div", { children: [_jsx("b", { children: w.name }), " ", _jsxs("span", { className: "dim", children: ["#", w.id] })] }), _jsxs("div", { className: "dim", children: [_jsx(Icon, { n: 'elem/' + w.elem + '.png', s: 16 }), " ", w.elem, " \u00B7 ", _jsx(Icon, { n: 'rar/' + w.rarity + '.png', s: 16 }), " ", rl(w.rarity), " \u00B7 Lv", w.lv] }), _jsx(Bar, { v: w.hp, max: w.maxhp }), _jsxs("div", { className: "uhp", children: [_jsx(Icon, { n: "status/hp.png", s: 14 }), " ", w.hp, "/", w.maxhp, " \u00B7 ", _jsx(Icon, { n: "status/atk.png", s: 14 }), " ", w.atk] })] })] }, w.id))) }), me && (_jsxs("div", { className: "card", children: [_jsxs("h3", { children: [_jsx(Sprite, { dex: me.dex, shiny: me.shiny, size: 40 }), " ", me.name, " ", _jsxs("span", { className: "dim", children: ["#", me.id] })] }), _jsxs("div", { className: "dim", children: ["Elemen ", me.elems.join(' + '), " \u00B7 Mood ", me.mood, " \u00B7 Affection ", me.aff] }), _jsxs("div", { className: "dim", children: ["EXP ", me.exp, "/", me.need] }), _jsx("div", { className: "row", children: team.map((t, i) => (_jsxs("button", { type: "button", className: 'btn' + (t && t.id === me.id ? ' primary' : ''), disabled: busy, onClick: () => run(() => api.setTeam(i + 1, me.id)), children: ["Slot ", i + 1] }, i))) }), _jsxs("div", { className: "row", children: [_jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('wispinfo ' + me.id), children: [_jsx(Icon, { n: "menu/wisp_info.png", s: 18 }), " Detail"] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('wisp'), children: [_jsx(Icon, { n: "menu/wisp_collection.png", s: 18 }), " Daftar"] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('give'), children: [_jsx(Icon, { n: "menu/feed.png", s: 18 }), " Beri"] }), _jsxs("button", { type: "button", className: "btn danger", disabled: busy, onClick: () => cmd('release ' + me.id), children: [_jsx(Icon, { n: "menu/release.png", s: 18 }), " Lepas"] })] })] }))] }));
    const CATNAME = { 1: 'Battle', 2: 'Wisp', 3: 'Tamer', 4: 'Bahan' };
    const BagTab = () => {
        const items = (snap.bagitems || []).filter((it) => it.cat === bagCat);
        return (_jsxs("div", { children: [_jsx("div", { className: "chips", children: [1, 2, 3, 4].map((c) => (_jsx("button", { type: "button", className: 'pill' + (bagCat === c ? ' on' : ''), onClick: () => { setBagCat(c); setBagSel(null); }, children: CATNAME[c] }, c))) }), items.length === 0 && _jsx("div", { className: "card dim", children: "Belum ada item di kategori ini." }), _jsx("div", { className: "grid-items", children: items.map((it) => (_jsxs("button", { type: "button", className: 'item' + (bagSel && bagSel.key === it.key ? ' on' : ''), onClick: () => setBagSel(it), children: [_jsx(IconFor, { t: it.name, s: 40 }), _jsx("span", { className: "iname", children: stripEmoji(it.name) }), _jsxs("span", { className: "cnt", children: ["\u00D7", it.n] })] }, it.key))) }), bagSel && (_jsxs("div", { className: "card", children: [_jsxs("h3", { children: [_jsx(IconFor, { t: bagSel.name, s: 26 }), " ", stripEmoji(bagSel.name)] }), _jsxs("div", { className: "dim", children: [bagSel.rar ? bagSel.rar + ' · ' : '', "jumlah ", bagSel.n, bagSel.sell ? ' · jual ' + bagSel.sell + ' G' : ''] }), _jsxs("div", { className: "row", children: [_jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('use ' + bagSel.base), children: [_jsx(Icon, { n: "menu/confirm.png", s: 18 }), " Pakai"] }), bagSel.sell > 0 && _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('sell ' + bagSel.base + ' 1'), children: [_jsx(Icon, { n: "menu/sell.png", s: 18 }), " Jual 1"] }), bagSel.sell > 0 && _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('sell ' + bagSel.base), children: [_jsx(Icon, { n: "menu/sell.png", s: 18 }), " Jual semua"] })] }), bagSel.cat === 1 && (snap.cat[bagSel.base] || {}).slot && (_jsx("div", { className: "row wrap", children: snap.wisps.map((w) => (_jsxs("button", { type: "button", className: "btn small", disabled: busy, onClick: () => cmd('equip ' + w.id + ' ' + bagSel.base), children: [_jsx(Icon, { n: "menu/equip.png", s: 16 }), " ", w.name, " #", w.id] }, w.id))) }))] }))] }));
    };
    const ShopTab = () => {
        if (!shopSel) {
            return (_jsxs("div", { children: [_jsx(PlaceBanner, { loc: "town", sub: "Bazaar Wanderer" }), _jsx("div", { className: "grid-shops", children: (snap.shops || []).map((s) => (_jsxs("button", { type: "button", className: 'shopcard' + (s.open ? '' : ' shut'), onClick: () => { setShopSel(s.key); setQty(1); }, children: [_jsx(Icon, { n: 'toko/' + s.key + '.png', s: 48 }), _jsx("b", { children: s.name }), _jsx("span", { className: "dim", children: s.kind }), _jsx("span", { className: 'badge' + (s.open ? ' ok' : ''), children: s.open ? 'Buka' : 'Tutup' })] }, s.key))) }), _jsxs("div", { className: "row", children: [_jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('bazaar'), children: [_jsx(Icon, { n: "toko/bazaar.png", s: 18 }), " Bazaar sekarang"] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => setHistOpen(true), children: [_jsx(Icon, { n: "menu/quest.png", s: 18 }), " Riwayat Bazaar"] })] }), _jsx("div", { className: "card", children: _jsx("div", { className: "dim", children: "Jam toko mengikuti waktu WIB. Bazaar hanya buka saat Wanderer datang, 5 menit tiap kedatangan." }) })] }));
        }
        const sh = (snap.shops || []).find((s) => s.key === shopSel) || { stock: [], name: '' };
        return (_jsxs("div", { children: [_jsxs("div", { className: "row between", children: [_jsxs("button", { type: "button", className: "btn", onClick: () => setShopSel(null), children: [_jsx(Icon, { n: "menu/back.png", s: 18 }), " Toko"] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd(sh.key), children: [_jsx(Icon, { n: "menu/help.png", s: 18 }), " Katalog"] })] }), _jsxs("div", { className: "card", children: [_jsxs("h3", { children: [_jsx(Icon, { n: 'toko/' + sh.key + '.png', s: 28 }), " ", sh.name, " ", _jsx("span", { className: "dim", children: sh.open ? 'buka' : 'tutup' })] }), _jsxs("div", { className: "dim", children: [sh.kind, " \u00B7 ", sh.hours] })] }), sh.stock.map((it) => {
                    const nm = snap.cat && snap.cat[it.key] ? snap.cat[it.key].name : it.key;
                    return (_jsxs("div", { className: "shoprow", children: [_jsx(IconFor, { t: nm, s: 34 }), _jsxs("div", { className: "sinfo", children: [_jsx("b", { children: stripEmoji(nm) }), _jsx("span", { className: "dim", children: it.desc || '' })] }), _jsxs("div", { className: "buycol", children: [_jsxs("div", { className: "stepper", children: [_jsx("button", { type: "button", className: "stp", disabled: busy || qty <= 1, onClick: () => setQty((q) => Math.max(1, q - 1)), children: "-" }), _jsx("span", { className: "stpn", children: qty }), _jsx("button", { type: "button", className: "stp", disabled: busy || qty >= 99, onClick: () => setQty((q) => Math.min(99, q + 1)), children: "+" })] }), _jsx("button", { type: "button", className: "btn primary", disabled: busy || !sh.open, onClick: () => { buyItem(sh.key, it.key, it, qty); }, children: it.price ? it.price * qty + ' G' : 'Pilih' })] })] }, it.key));
                })] }));
    };
    const MeTab = () => (_jsxs("div", { children: [_jsxs("div", { className: "card profile", children: [_jsx(Icon, { n: "npc/tamer_portrait.png", s: 72, cls: "portrait" }), _jsxs("div", { children: [_jsxs("h3", { children: [snap.name, " ", snap.active_badge ? _jsx(Icon, { n: 'badge/' + snap.active_badge.toLowerCase().replace(/ /g, '') + '.png', s: 22 }) : null] }), _jsxs("div", { className: "dim", children: ["Tamer Lv", snap.lv, " \u00B7 EXP ", snap.exp, "/", snap.need] }), _jsxs("div", { className: "dim", children: [_jsx(Icon, { n: "status/gold_currency.png", s: 14 }), " ", snap.gold, " G \u00B7 ", _jsx(Icon, { n: "status/stamina.png", s: 14 }), " ", snap.stamina, "/20 \u00B7", ' ', _jsx(Icon, { n: "status/wisp_exp.png", s: 14 }), " Dex ", snap.dex, "/52 \u00B7 Wisp ", snap.wisps.length, "/50"] })] })] }), _jsxs("div", { className: "card", children: [_jsxs("h3", { children: [_jsx(Icon, { n: "menu/home.png", s: 22 }), " Rumah Lv", snap.house.lv] }), _jsxs("div", { className: "buildrow", children: [_jsx(Icon, { n: 'build/house_lv_' + Math.min(5, Math.max(1, snap.house.lv)) + '.png', s: 64 }), _jsx("div", { className: "dim", children: snap.house.up ? 'Upgrade ke Lv' + snap.house.up + ' berjalan' : 'Perabot ' + (snap.house.furn || []).length + '/4' })] }), _jsxs("div", { className: "row", children: [_jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('rumah'), children: [_jsx(Icon, { n: "menu/home.png", s: 18 }), " Rumah"] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('play'), children: [_jsx(Icon, { n: "menu/play.png", s: 18 }), " Play"] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('rest'), children: [_jsx(Icon, { n: "menu/rest.png", s: 18 }), " Rest"] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('rumah upgrade'), children: [_jsx(Icon, { n: "menu/home.png", s: 18 }), " Upgrade"] })] })] }), _jsxs("div", { className: "card", children: [_jsxs("h3", { children: [_jsx(Icon, { n: "menu/breed.png", s: 22 }), " Nest ", snap.nest.lv ? 'Lv' + snap.nest.lv : 'belum dibangun'] }), _jsxs("div", { className: "buildrow", children: [_jsx(Icon, { n: 'build/' + (snap.nest.lv ? 'nest_lv_' + Math.min(3, snap.nest.lv) : 'unbuilt_construction') + '.png', s: 64 }), _jsx("div", { className: "dim", children: snap.nest.up ? 'Pembangunan berjalan' : snap.nest.breed ? 'Breeding berjalan' : 'Siap untuk breeding bila sudah dibangun' })] }), _jsxs("div", { className: "row", children: [_jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('nest'), children: [_jsx(Icon, { n: "menu/breed.png", s: 18 }), " Nest"] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('breed'), children: [_jsx(Icon, { n: "menu/confirm.png", s: 18 }), " Breed"] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd(snap.nest.lv ? 'nest upgrade' : 'nest build'), children: [_jsx(Icon, { n: "menu/breed.png", s: 18 }), " ", snap.nest.lv ? 'Upgrade Nest' : 'Bangun Nest'] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('workbench'), children: [_jsx(Icon, { n: "build/workbench.png", s: 18 }), " Workbench"] })] })] }), _jsxs("div", { className: "card", children: [_jsxs("h3", { children: [_jsx(Icon, { n: "menu/wispdex.png", s: 22 }), " Badge"] }), _jsx("div", { className: "grid-badge", children: BADGES.map((b) => {
                            const own = (snap.badges || []).includes(b.name);
                            return (_jsxs("button", { type: "button", className: 'badgecard' + (own ? '' : ' off'), disabled: busy, onClick: () => cmd('badge'), children: [_jsx(Icon, { n: 'badge/' + b.slug + '.png', s: 40 }), _jsx("span", { children: b.name })] }, b.name));
                        }) })] }), _jsxs("div", { className: "card", children: [_jsxs("h3", { children: [_jsx(Icon, { n: "menu/main_menu.png", s: 22 }), " Menu"] }), _jsx("div", { className: "row wrap", children: [['quest', 'Quest', 'quest'], ['daily', 'Daily', 'daily'], ['pack', 'Pack', 'bag'], ['equipment', 'Equipment', 'equip'], ['toko', 'Toko', 'shop'], ['help', 'Help', 'help']].map(([c, l, ic]) => (_jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd(c), children: [_jsx(Icon, { n: 'menu/' + ic + '.png', s: 18 }), " ", l] }, c))) })] }), _jsxs("div", { className: "card", children: [_jsxs("h3", { children: [_jsx(Icon, { n: "menu/notify.png", s: 22 }), " Notifikasi browser"] }), _jsx("div", { className: "dim", children: notifPerm === 'granted' ? 'Aktif. Kabar baru muncul sebagai notifikasi saat tab ini ada di latar.'
                            : notifPerm === 'denied' ? 'Diblokir browser. Izinkan lewat setelan situs di browser.'
                                : notifPerm === 'unsupported' ? 'Browser ini tidak mendukung notifikasi.'
                                    : 'Belum aktif. Saat app tertutup total, notifikasi belum bisa dikirim tanpa server.' }), notifPerm === 'default' && (_jsx("div", { className: "row", children: _jsx("button", { type: "button", className: "btn primary", onClick: async () => { try {
                                setNotifPerm(await Notification.requestPermission());
                            }
                            catch { /* abaikan */ } }, children: "Nyalakan notifikasi" }) }))] }), _jsxs("div", { className: "card", children: [_jsx("h3", { children: "Tampilan" }), _jsxs("div", { className: "row", children: [_jsxs("button", { type: "button", className: 'pill' + (theme === 'dark' ? ' on' : ''), onClick: () => setTheme('dark'), children: [_jsx(Icon, { n: "status/weather_night.png", s: 18 }), " Gelap"] }), _jsxs("button", { type: "button", className: 'pill' + (theme === 'light' ? ' on' : ''), onClick: () => setTheme('light'), children: [_jsx(Icon, { n: "status/weather_day.png", s: 18 }), " Terang"] })] })] }), _jsxs("div", { className: "card", children: [_jsx("h3", { children: "Mesin" }), _jsx("div", { className: "dim", children: "Logika game = engine Python asli (v1.16.6) yang jalan di browser lewat Pyodide. Tampilan ini baru." }), _jsx("div", { className: "row", children: _jsx("button", { type: "button", className: "btn danger", onClick: async () => {
                                await run(() => api.reset());
                                clearSave();
                                setLog([]);
                                setBattle(null);
                                setRunes(null);
                                setScreens(null);
                            }, children: "Reset save" }) })] })] }));
    const HomeTab = () => (_jsxs("div", { children: [_jsx(PlaceBanner, { loc: "home", sub: 'Lv' + snap.house.lv }), _jsxs("div", { className: "card", children: [_jsxs("h3", { children: [_jsx(Icon, { n: "menu/home.png", s: 22 }), " Rumah Lv", snap.house.lv] }), _jsxs("div", { className: "buildrow", children: [_jsx(Icon, { n: 'build/house_lv_' + Math.min(5, Math.max(1, snap.house.lv)) + '.png', s: 72 }), _jsx("div", { className: "dim", children: snap.house.up ? 'Upgrade ke Lv' + snap.house.up + ' berjalan' : 'Perabot ' + (snap.house.furn || []).length + '/4' })] }), _jsxs("div", { className: "row", children: [_jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('rumah'), children: [_jsx(Icon, { n: "menu/home.png", s: 18 }), " Rumah"] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('play'), children: [_jsx(Icon, { n: "menu/play.png", s: 18 }), " Play"] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('rest'), children: [_jsx(Icon, { n: "menu/rest.png", s: 18 }), " Rest"] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('rumah upgrade'), children: [_jsx(Icon, { n: "menu/home.png", s: 18 }), " Upgrade"] })] })] }), _jsxs("div", { className: "card", children: [_jsxs("h3", { children: [_jsx(Icon, { n: "menu/breed.png", s: 22 }), " Nest ", snap.nest.lv ? 'Lv' + snap.nest.lv : 'belum dibangun'] }), _jsxs("div", { className: "buildrow", children: [_jsx(Icon, { n: 'build/' + (snap.nest.lv ? 'nest_lv_' + Math.min(3, snap.nest.lv) : 'unbuilt_construction') + '.png', s: 72 }), _jsx("div", { className: "dim", children: snap.nest.up ? 'Pembangunan berjalan' : snap.nest.breed ? 'Breeding berjalan' : 'Bangun Nest untuk breeding' })] }), _jsxs("div", { className: "row", children: [_jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('nest'), children: [_jsx(Icon, { n: "menu/breed.png", s: 18 }), " Nest"] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('breed'), children: [_jsx(Icon, { n: "menu/confirm.png", s: 18 }), " Breed"] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd(snap.nest.lv ? 'nest upgrade' : 'nest build'), children: [_jsx(Icon, { n: "menu/breed.png", s: 18 }), " ", snap.nest.lv ? 'Upgrade Nest' : 'Bangun Nest'] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: () => cmd('workbench'), children: [_jsx(Icon, { n: "build/workbench.png", s: 18 }), " Workbench"] })] })] })] }));
    const ActionBar = () => {
        if (battle && !battle.done)
            return _jsx("div", { className: "hint", children: "Bertarung\u2026" });
        if (battle && battle.done) {
            return (_jsxs("div", { className: "row center", children: [battle.win && _jsxs("button", { type: "button", className: "btn primary", disabled: busy, onClick: () => setBattle(null), children: [_jsx(Icon, { n: "menu/capture.png", s: 20 }), " Tangkap"] }), _jsx("button", { type: "button", className: "btn", onClick: () => setBattle(null), children: battle.win ? 'Tutup' : 'Lanjut' })] }));
        }
        if (pending && runes)
            return _jsx("div", { className: "hint", children: "Pilih 1 Rune di atas" });
        if (pending && !pending.beaten) {
            return (_jsxs("div", { className: "row center", children: [_jsxs("button", { type: "button", className: "btn primary", disabled: busy, onClick: doBattleRoll, children: [_jsx(Icon, { n: "menu/battle.png", s: 20 }), " Battle"] }), _jsxs("button", { type: "button", className: "btn", disabled: busy, onClick: doFlee, children: [_jsx(Icon, { n: "menu/flee.png", s: 20 }), " Flee"] })] }));
        }
        if (pending) {
            return (_jsxs("div", { className: "row center", children: [ORBS.map(([kind, label, icon]) => (_jsxs("button", { type: "button", className: "btn primary", disabled: busy || !orbCount(kind), onClick: () => doCatch(kind), children: [_jsx(Icon, { n: 'item/' + icon + '.png', s: 20 }), " ", label, _jsxs("small", { children: ["\u00D7", orbCount(kind)] })] }, kind))), _jsx("button", { type: "button", className: "btn", disabled: busy, onClick: doFlee, children: _jsx(Icon, { n: "menu/flee.png", s: 20 }) })] }));
        }
        if (isWild(tab)) {
            return (_jsxs("button", { type: "button", className: "btn primary wide", disabled: busy, onClick: doExplore, children: [_jsx(Icon, { n: "menu/explore.png", s: 22 }), " Jelajah ", D.LOCATIONS[loc][0], " \u00B7 1 stamina"] }));
        }
        return _jsx("div", { className: "hint", children: "Pilih menu di bawah" });
    };
    const DOCK = [['map', 'main_menu.png', 'Peta'], ['wisp', 'wisp_collection.png', 'Wisp'], ['bag', 'bag.png', 'Tas'], ['me', 'profile.png', 'Profil']];
    return (_jsxs("div", { className: "app", "data-theme": theme, children: [_jsxs("div", { className: "hud", children: [_jsxs("span", { className: "pill ghost", children: [_jsx(Icon, { n: "menu/profile.png", s: 18 }), " ", snap.lv, " ", snap.name] }), _jsxs("span", { className: "pill ghost", children: [_jsx(Icon, { n: "status/gold_currency.png", s: 18 }), " ", snap.gold] }), _jsxs("span", { className: "pill ghost", children: [_jsx(Icon, { n: "status/stamina.png", s: 18 }), " ", snap.stamina, "/20"] }), _jsxs("span", { className: "pill ghost", children: [_jsx(Icon, { n: isNight ? 'status/weather_night.png' : 'status/weather_day.png', s: 18 }), " ", snap.hhmm] }), _jsxs("button", { type: "button", className: "pill ghost bell", "aria-label": "Notifikasi", onClick: () => setNotifOpen(true), children: [_jsx(Icon, { n: "menu/notify.png", s: 18 }), (snap.notices || []).length > 0 && _jsx("b", { className: "dot", children: (snap.notices || []).length })] }), _jsx("button", { type: "button", className: "pill ghost menu-btn", onClick: () => cmd('menu'), children: _jsx(Icon, { n: "menu/main_menu.png", s: 18 }) })] }), _jsxs("div", { className: "body", children: [tab === 'map' && _jsx(MapTab, {}), tab === 'home' && _jsx(HomeTab, {}), tab === 'town' && _jsx(ShopTab, {}), tab === 'wisp' && _jsx(WispTab, {}), tab === 'bag' && _jsx(BagTab, {}), tab === 'me' && _jsx(MeTab, {}), isWild(tab) && _jsx(StageTab, {})] }), _jsxs("div", { className: "bar-bottom", children: [_jsx("div", { className: "actbar", children: _jsx(ActionBar, {}) }), _jsxs("div", { className: "dock", children: [DOCK.map(([k, ic, label]) => (_jsxs("button", { type: "button", className: 'dockbtn' + (tab === k ? ' on' : ''), onClick: () => { setTab(k); setShopSel(null); }, children: [_jsx(Icon, { n: 'menu/' + ic, s: 24 }), _jsx("span", { children: label })] }, k))), _jsxs("button", { type: "button", className: "dockbtn", onClick: () => cmd('quest'), children: [_jsx(Icon, { n: "menu/quest.png", s: 24 }), _jsx("span", { children: "Quest" })] })] })] }), cut && _jsx(Cut, {}), screens && _jsx(Sheet, { screens: screens, onClose: () => setScreens(null), onCmd: (c) => cmd(c), busy: busy }), histOpen && (_jsx("div", { className: "sheet-wrap", onClick: () => setHistOpen(false), children: _jsxs("div", { className: "sheet", onClick: (e) => e.stopPropagation(), children: [_jsxs("div", { className: "sheet-top", children: [_jsx("b", { children: "Riwayat Bazaar" }), _jsx("button", { type: "button", className: "x", onClick: () => setHistOpen(false), children: "Tutup" })] }), _jsxs("div", { className: "sheet-body", children: [(snap.bazaar_hist || []).length === 0 && _jsx("div", { className: "card dim", children: "Belum ada kedatangan Wanderer yang tercatat." }), (snap.bazaar_hist || []).slice().reverse().map((h) => (_jsxs("div", { className: "card", children: [_jsxs("div", { className: "row between", children: [_jsxs("b", { children: [h.at, " WIB"] }), _jsx("span", { className: 'badge' + (h.missed ? ' shut' : ' ok'), children: h.missed ? 'terlewat' : 'kamu buka' })] }), _jsx("div", { className: "dim", children: h.day }), (h.items || []).map((it) => (_jsxs("div", { className: "srow", children: [_jsx(IconFor, { t: it.name, s: 20 }), _jsxs("div", { children: [_jsx("div", { children: stripEmoji(it.name) }), _jsxs("div", { className: "dim sub", children: [it.price, " G \u00B7 ", rl(it.rarity)] })] })] }, it.key)))] }, h.slot)))] })] }) })), notifOpen && (_jsx("div", { className: "sheet-wrap", onClick: () => setNotifOpen(false), children: _jsxs("div", { className: "sheet", onClick: (e) => e.stopPropagation(), children: [_jsxs("div", { className: "sheet-top", children: [_jsx("b", { children: "Notifikasi" }), _jsx("button", { type: "button", className: "x", onClick: () => setNotifOpen(false), children: "Tutup" })] }), _jsxs("div", { className: "sheet-body", children: [(snap.notices || []).length === 0 && _jsx("div", { className: "card dim", children: "Belum ada kabar baru." }), (snap.notices || []).slice().reverse().map((n) => (_jsxs("div", { className: "card notif", children: [_jsx(Icon, { n: n.icon || 'menu/notify.png', s: 26 }), _jsxs("div", { children: [_jsx("b", { children: n.title }), _jsx("div", { className: "dim", children: n.body })] })] }, n.id))), (snap.notices || []).length > 0 && (_jsx("div", { className: "row", children: _jsx("button", { type: "button", className: "btn", disabled: busy, onClick: () => run(() => api.clearNotices()), children: "Tandai dibaca" }) }))] })] }) }))] }));
}
