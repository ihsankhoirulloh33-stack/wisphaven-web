import React, { useEffect, useRef, useState } from 'react';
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
const ORBS: [string, string, string][] = [['clay', 'Clay', 'clayorb'], ['silver', 'Silver', 'silverorb'], ['gold', 'Gold', 'goldorb'], ['aura', 'Aura', 'emberorb']];
const WILD = ['meadow', 'forest', 'ember', 'shore', 'cave', 'ridge', 'ruins'];

function Boot({ stage, secs }: any) {
    return (
        <div className="boot">
            <div className="boot-logo"><b>WISPHAVEN</b></div>
            <div className="boot-sub">Misty Haven Valley</div>
            <div className="boot-track"><i style={{ width: stage.pct + '%' }} /></div>
            <div className="boot-row"><span>{stage.label}…</span><span>{stage.pct}%</span></div>
            <div className="boot-note">Mesin game (Python asli) dimuat sekali di browser. Buka pertama ±10–15 detik di HP, berikutnya ±3 detik.</div>
            <div className="boot-secs">{secs}s</div>
        </div>
    );
}

function Sheet({ screens, onClose, onCmd, busy }: any) {
    return (
        <div className="sheet-wrap" onClick={onClose}>
            <div className="sheet" onClick={(e) => e.stopPropagation()}>
                <div className="sheet-top">
                    <b>{screens[0] && screens[0].title ? screens[0].title : 'WispHaven'}</b>
                    <button type="button" className="x" onClick={onClose}>Tutup</button>
                </div>
                <div className="sheet-body">
                    {screens.map((sc: any, i: number) => (
                        <div key={i}>
                            {sc.blocks.map((b: any, o: number) => (
                                <div className="card" key={o}>
                                    {b.title.length > 0 && (
                                        <h3>
                                            <IconFor t={b.title.map((d: any) => d[1]).join('')} s={22} />{' '}
                                            {b.title.map((d: any, u: number) => (d[0] ? <b key={u}>{d[1]}</b> : <span key={u}>{d[1]}</span>))}
                                        </h3>
                                    )}
                                    {b.rows.map((r: any, u: number) => r.kind === 'plain' ? (
                                        <div className="splain" key={u}>
                                            {r.t.map((p: any, h: number) => (p[0] ? <b key={h}>{p[1]}</b> : <span key={h}>{p[1]}</span>))}
                                            {r.subs.map((p: any, h: number) => (
                                                <div className="dim sub" key={h}>{p.map((m: any, y: number) => (m[0] ? <b key={y}>{m[1]}</b> : <span key={y}>{m[1]}</span>))}</div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="srow" key={u}>
                                            <IconFor t={r.t.map((p: any) => p[1]).join('')} s={20} />
                                            <div>
                                                <div>{r.t.map((p: any, h: number) => (p[0] ? <b key={h}>{p[1]}</b> : <span key={h}>{p[1]}</span>))}</div>
                                                {r.subs.map((p: any, h: number) => (
                                                    <div className="dim sub" key={h}>
                                                        <IconFor t={p.map((m: any) => m[1]).join('')} s={16} />{' '}
                                                        {p.map((m: any, y: number) => (m[0] ? <b key={y}>{m[1]}</b> : <span key={y}>{m[1]}</span>))}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ))}
                            {sc.tips.length > 0 && (
                                <div className="tips">{sc.tips.map((t: any, o: number) => (t[0] ? <b key={o}>{t[1]}</b> : <span key={o}>{t[1]}</span>))}</div>
                            )}
                            {sc.buttons.length > 0 && (
                                <div className="kb">
                                    {sc.buttons.map((row: any, o: number) => (
                                        <div className="kbrow" key={o}>
                                            {row.map((b: any, u: number) => (
                                                <button type="button" className="btn" key={u} disabled={busy} onClick={() => onCmd(b.cb)}>
                                                    <IconFor t={b.label} s={18} /> {b.label}
                                                </button>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function App() {
    const [save] = useState(() => loadSave());
    const [stage, setStage] = useState({ pct: 0, label: 'memulai' });
    const [secs, setSecs] = useState(0);
    const [ready, setReady] = useState(false);
    const [snap, setSnap] = useState<any>(null);
    const [tab, setTab] = useState('map');
    const [cut, setCut] = useState<any>(null);
    const [walking, setWalking] = useState(false);
    const [dx, setDx] = useState(240);
    const [loc, setLoc] = useState('meadow');
    const [log, setLog] = useState<string[]>([]);
    const [runes, setRunes] = useState<any>(null);
    const [battle, setBattle] = useState<any>(null);
    const [busy, setBusy] = useState(false);
    const [theme, setTheme] = useState(() => { try { return localStorage.getItem('whw.theme') || 'dark'; } catch { return 'dark'; } });
    const [nameIn, setNameIn] = useState('');
    const [selWisp, setSelWisp] = useState(0);
    const [screens, setScreens] = useState<any>(null);
    const [notifOpen, setNotifOpen] = useState(false);
    const [histOpen, setHistOpen] = useState(false);
    const [notifPerm, setNotifPerm] = useState<string>(() => { try { return typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'; } catch { return 'unsupported'; } });
    const noticesSeen = useRef(0);
    const [qty, setQty] = useState(1);
    const [bagCat, setBagCat] = useState(1);
    const [bagSel, setBagSel] = useState<any>(null);
    const [shopSel, setShopSel] = useState<any>(null);
    const [booted, setBooted] = useState(false);
    const tParam = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('t') || '' : '';
    const logRef = useRef<any>(null);
    const stageRef = useRef<any>(null);

    const push = (m: any) => {
        const arr = (Array.isArray(m) ? m : [m]).map((x: any) => stripEmoji(typeof x === 'string' ? x : String(x || ''))).filter(Boolean);
        if (arr.length) setLog((l) => [...l, ...arr].slice(-40));
    };

    useEffect(() => {
        if (booted) return;
        let alive = true;
        const t0 = Date.now();
        const timer = setInterval(() => { if (alive) setSecs(Math.round((Date.now() - t0) / 100) / 10); }, 100);
        (async () => {
            try {
                await bootEngine((s) => { if (alive) setStage(s); });
                const r = api.boot(save);
                if (!alive) return;
                setSnap(r.snap);
                setReady(true);
                setStage({ pct: 100, label: 'siap' });
                push(save ? 'Save dimuat.' : 'Selamat datang di Misty Haven Valley.');
            } catch (e: any) {
                setStage({ pct: 100, label: 'gagal memuat: ' + (e && e.message ? e.message : e) });
            } finally {
                clearInterval(timer);
                if (alive) setBooted(true);
            }
        })();
        return () => { alive = false; };
    }, [booted]);

    useEffect(() => { if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight; }, [log]);
    useEffect(() => { noticesSeen.current = snap && snap.notices ? snap.notices.length : 0; }, [snap]);

    useEffect(() => {
        if (!ready || !snap) return;
        const poll = setInterval(async () => {
            if (document.visibilityState === 'visible') return;
            try {
                const r = await api.snapshot();
                const ns = (r && r.snap && r.snap.notices) || [];
                if (ns.length > noticesSeen.current) {
                    const fresh = ns.slice(noticesSeen.current);
                    noticesSeen.current = ns.length;
                    for (const n of fresh) await notify(n.title, n.body);
                }
            } catch { /* abaikan */ }
        }, 60000);
        const onVis = () => { if (document.visibilityState === 'visible') run(() => api.snapshot()); };
        document.addEventListener('visibilitychange', onVis);
        return () => { clearInterval(poll); document.removeEventListener('visibilitychange', onVis); };
    }, [ready, !!snap]);

    useEffect(() => {
        document.body.style.background = theme === 'light' ? '#f5f2fb' : '#12101c';
        try { localStorage.setItem('whw.theme', theme); } catch { /* abaikan */ }
    }, [theme]);

    useEffect(() => {
        if (!ready || !snap) return;
        const t = setTimeout(() => {
            try {
                const dump = api.dump();
                if (saveSave(dump)) { /* tersimpan */ }
            } catch { /* abaikan */ }
        }, 700);
        return () => clearTimeout(t);
    }, [snap, ready]);

    useEffect(() => {
        if (!battle || battle.done) return;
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

    const notify = async (title: string, body: string) => {
        if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
        try {
            const reg = await navigator.serviceWorker.getRegistration();
            if (reg && (reg as any).showNotification) {
                await (reg as any).showNotification(title, { body, icon: A2 + 'menu/notify.png', badge: A2 + 'menu/notify.png' });
                return;
            }
        } catch { /* lanjut ke Notification biasa */ }
        try { new Notification(title, { body }); } catch { /* abaikan */ }
    };

    const run = async (f: () => any, after?: (r: any) => void) => {
        if (busy) return;
        setBusy(true);
        try {
            const r = await f();
            if (r && r.snap) setSnap(r.snap);
            if (r && r.err) push(r.err);
            if (r && r.msgs) push(r.msgs);
            if (after) after(r);
            return r;
        } catch (e: any) {
            push(e && e.message ? e.message : e);
        } finally {
            setBusy(false);
        }
    };

    const cmd = (c: string) => run(() => {
        const r = api.screen(c);
        setScreens(r.screens);
        return r;
    });

    if (!booted || !ready) return <Boot stage={stage} secs={secs} />;
    if (!snap) return <div className="card">Engine siap, tapi state tidak terbaca.</div>;

    const isNight = tParam ? tParam === 'night' : snap.night;
    const art = (a: string) => `url(${A2}scene/port/${a}_${isNight ? 'night' : 'day'}.png)`;
    const art2 = (a: string) => `url(${A2}scene/port/${a}_${isNight ? 'night' : 'day'}.png), url(${A2}scene/${a}_${isNight ? 'night' : 'day'}.png)`;
    const showAll = (() => { try { return new URLSearchParams(location.search).has('all'); } catch { return false; } })();
    const unlocked = (k: string) => showAll || (snap.locs || []).includes(k);
    const isWild = (k: string) => WILD.includes(k);
    const nmOf = (k: string) => (snap.cat && snap.cat[k] && snap.cat[k].name ? stripEmoji(snap.cat[k].name) : stripEmoji(k));
    const orbCount = (k: string) => (k === 'aura' ? snap.bag[(snap.pending ? snap.pending.elem : 'ember') + 'orb'] || 0 : snap.bag[k + 'orb'] || 0);
    const me = snap.wisps.find((w: any) => w.id === selWisp) || snap.wisps[0];
    const team = snap.team || [];
    const pending = snap.pending;

    const startGame = async (n?: string) => { await run(() => api.newGame(n || 'Tamer')); setTab('map'); };
    const pickStart = async (k: string) => { await run(() => api.pickStarter(k)); };

    if (!snap.started || !snap.chosen) {
        const starters: [number, string][] = [[9, 'pondling'], [22, 'fledge'], [2, 'kindlet']];
        return (
            <div className="app" data-theme={theme}>
                <div className="hero">
                    <div className="logo"><b>WISPHAVEN</b></div>
                    <div className="tag">Misty Haven Valley</div>
                    <div className="hero-art"><Sprite dex={9} size={96} /><Sprite dex={22} size={96} /><Sprite dex={2} size={96} /></div>
                    <p className="story">Kabut tipis turun di lembah. Lentera tua berkedip, dan dari balik semak seekor Wisp kecil mengintip.</p>
                </div>
                {snap.started ? (
                    <div className="card">
                        <h3><Icon n="menu/team.png" s={22} /> Pilih Wisp pertamamu</h3>
                        <div className="dim">Gratis · Lv3 · Affection 20 · Mood 60</div>
                        <div className="starters">
                            {starters.map(([dex, key]) => (
                                <button type="button" className="starter" key={key} disabled={busy} onClick={() => pickStart(key)}>
                                    <Sprite dex={dex} size={72} />
                                    <b>{D.SPECIES[String(dex)][0]}</b>
                                    <span><Icon n={'elem/' + D.SPECIES[String(dex)][2] + '.png'} s={16} /> {D.SPECIES[String(dex)][2]} · {rl(D.SPECIES[String(dex)][3])}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="card">
                        <h3><Icon n="menu/profile.png" s={22} /> Nama Tamer</h3>
                        <input className="in" value={nameIn} maxLength={24} placeholder="Nama Tamer"
                            onChange={(e) => setNameIn(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter') startGame(nameIn.trim()); }} />
                        <div className="dim">Dipakai di profil dan sapaan. Maksimal 24 huruf.</div>
                    </div>
                )}
                <div className="bar-bottom">
                    {snap.started
                        ? <div className="hint">Ketuk salah satu Wisp di atas</div>
                        : <button type="button" className="btn primary wide" disabled={!nameIn.trim() || busy} onClick={() => startGame(nameIn.trim())}>Mulai</button>}
                </div>
            </div>
        );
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

    const openLoc = (k: string) => {
        if (k === 'home' || k === 'town') { setTab(k); return; }
        if (!unlocked(k)) { push('Lokasi ini belum terbuka. Naikkan level Tamer dulu.'); return; }
        setLoc(k);
        setTab(k);
    };

    const MapTab = () => {
        const h = NODES.length * 118;
        const nodes = NODES.map((n, i) => ({ ...n, y: 70 + i * 118, locked: isWild(n.k) && !unlocked(n.k) }));
        return (
            <div className="mapwrap">
                <div className="mapsky" />
                <div className="map" style={{ height: h }}>
                    <svg className="trail" viewBox={`0 0 100 ${h}`} preserveAspectRatio="none">
                        {nodes.slice(1).map((n, i) => {
                            const p = nodes[i];
                            return <line key={n.k} x1={p.x} y1={p.y} x2={n.x} y2={n.y} strokeDasharray="2 3" strokeWidth="1.1" />;
                        })}
                    </svg>
                    {nodes.map((n, i) => (
                        <button type="button" key={n.k} className={'node' + (n.locked ? ' locked' : '') + (i === 0 ? ' first' : '')}
                            style={{ left: n.x + '%', top: n.y }} onClick={() => openLoc(n.k)}>
                            <span className="nodepic" style={{ backgroundImage: art(n.art) }} />
                            <span className="nodelabel">{n.label}</span>
                            {n.locked && <span className="nodelock"><Icon n="status/lock.png" s={16} /></span>}
                            {!n.locked && n.k === 'home' && <span className="nodetag">{snap.house.lv >= 1 ? 'Lv' + snap.house.lv : ''}</span>}
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    const Cut = () => cut ? (
        <div className="cut" onClick={() => setCut(null)}>
            <div className="cut-scene" style={{ backgroundImage: art2(cut.art) }}>
                {cut.sprite && <div className="cut-spr"><Sprite dex={cut.sprite.dex} shiny={cut.sprite.shiny} size={92} /></div>}
                {cut.gold ? <div className={'cut-gold' + (cut.gold < 0 ? ' minus' : '')}>{cut.gold > 0 ? '+' + cut.gold + ' G' : cut.gold + ' G'}</div> : null}
            </div>
            <div className="cut-box">
                {cut.lines.map((l: string, i: number) => <div className="cut-line" key={i} style={{ animationDelay: i * 0.35 + 's' }}>{l}</div>)}
                <div className="cut-tap">ketuk untuk lanjut</div>
            </div>
        </div>
    ) : null;

    const doExplore = () => run(() => api.explore(loc), (r: any) => {
        const w = stageRef.current ? stageRef.current.clientWidth : 380;
        setDx(Math.max(40, Math.round(w * 0.84 - 78)));
        setWalking(true);
        setTimeout(() => setWalking(false), 1220);
        const show = (c: any) => setTimeout(() => setCut(c), 1240);
        const a = isWild(loc) ? loc : 'meadow';
        if (r.wild) show({ art: a, sprite: r.snap && r.snap.pending ? { dex: r.snap.pending.dex, shiny: r.snap.pending.shiny } : null, lines: ['Kamu menyusuri ' + D.LOCATIONS[loc][0] + '.', 'Wisp liar muncul dari balik semak!'] });
        else if (r.gold) show({ art: a, gold: r.gold, lines: ['Jejakmu membawa hasil.', '+' + r.gold + ' Gold masuk kantong.'] });
        else if (r.items && Object.keys(r.items).length) show({ art: a, lines: ['Kamu menemukan sesuatu.', Object.keys(r.items).map((k) => nmOf(k) + ' x' + r.items[k]).join(', ')] });
        else show({ art: a, lines: ['Kamu menyusuri ' + D.LOCATIONS[loc][0] + '.', 'Tidak ada apa-apa kali ini.'] });
    });

    const doBattleRoll = () => run(() => api.battleRoll(), (r: any) => { if (r.runes) setRunes(r.runes); });

    const doBattleRun = (i: number) => run(() => api.battleRun(i), (r: any) => {
        if (!r.steps) return;
        setRunes(null);
        const hp = team.map((t: any) => (t ? t.hp : 0));
        setBattle({ steps: r.steps, i: -1, php: hp, ehp: r.ehp0, units: r.units, ehp0: r.ehp0, win: r.win, done: false, msgs: r.msgs, gold: r.gold });
    });

    const doReroll = () => run(() => api.battleReroll(), (r: any) => {
        if (r && r.runes && r.runes.length) setRunes(r.runes);
        if (r && r.done === false && r.screens && r.screens.length) setScreens(r.screens);
    });

    const doCatch = (kind: string) => run(() => api.catchWisp(kind), (r: any) => {
        if (r.caught) setCut({
            art: isWild(loc) ? loc : 'meadow',
            sprite: r.snap && r.snap.wisps && r.snap.wisps.length ? r.snap.wisps[r.snap.wisps.length - 1] : null,
            lines: ['Orb melayang... dan mengunci.', 'Wisp baru masuk timmu!']
        });
    });

    const doFlee = () => run(() => api.flee());

    const buyItem = (shopKey: string, itemKey: string, item: any, n = 1) => run(() => {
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
        return (
            <div className="card battle">
                <div className="bhead">
                    <span><Icon n="menu/battle.png" s={20} /> Pertarungan</span>
                    <span className="dim">Ronde {battle.steps[Math.max(0, battle.i)]?.r || 0}</span>
                </div>
                <div className="arena">
                    <div className="side">
                        {team.map((w: any, i: number) => {
                            const u = units.find((x: any) => x.i === i);
                            const hp = php[i] != null ? php[i] : (w ? w.hp : 0);
                            if (!w) return <div className="unit empty" key={i}>Slot {i + 1}</div>;
                            return (
                                <div className={'unit' + (hp <= 0 ? ' dead' : '') + (battle.hit === 'p' + i ? ' hit' : '')} key={i}>
                                    <Sprite dex={w.dex} shiny={w.shiny} size={52} flip />
                                    <div className="uname">{w.name} <span className="dim">Lv{w.lv}</span></div>
                                    <Bar v={hp} max={u ? u.maxhp : w.maxhp} />
                                    <div className="uhp"><Icon n="status/hp.png" s={14} /> {hp}/{u ? u.maxhp : w.maxhp}</div>
                                    {battle.hit === 'p' + i && <div className="pop">-{battle.pop}</div>}
                                </div>
                            );
                        })}
                    </div>
                    <div className="vs">VS</div>
                    <div className="side right">
                        <div className={'unit foe' + (battle.ehp <= 0 ? ' dead' : '') + (battle.hit === 'e0' ? ' hit' : '')}>
                            <Sprite dex={pending.dex} shiny={pending.shiny} size={64} />
                            <div className="uname">{pending.name} <span className="dim">Lv{pending.lv}</span></div>
                            <Bar v={battle.ehp} max={battle.ehp0} />
                            <div className="uhp"><Icon n="status/hp.png" s={14} /> {battle.ehp}/{battle.ehp0}</div>
                            {battle.hit === 'e0' && <div className="pop">-{battle.pop}{battle.popCrit ? '!' : ''}</div>}
                        </div>
                    </div>
                </div>
                {battle.done && <div className={'res ' + (battle.win ? 'win' : 'lose')}>{battle.win ? 'Menang! ' + pending.name + ' melemah dan masih bisa ditangkap.' : 'Kalah. ' + pending.name + ' kabur.'}</div>}
                {battle.done && battle.msgs && battle.msgs.slice(0, 4).map((m: string, i: number) => <div className="dim" key={i}>{stripEmoji(m)}</div>)}
            </div>
        );
    };

    const EncounterCard = () => (
        <div className="card enc">
            <div className="erow">
                <Sprite dex={pending.dex} shiny={pending.shiny} size={88} />
                <div>
                    <div className="ename"><b>{pending.name}</b></div>
                    <div className="dim"><Icon n={'elem/' + pending.elem + '.png'} s={16} /> {pending.elem} · <Icon n={'rar/' + pending.rarity + '.png'} s={16} /> {rl(pending.rarity)} · Lv{pending.lv}</div>
                    <Bar v={pending.hp} max={pending.hpmax} />
                    <div className="uhp"><Icon n="status/hp.png" s={14} /> {pending.hp}/{pending.hpmax}</div>
                    {pending.beaten && <div className="tagline">Sudah melemah. Tangkap dengan Orb.</div>}
                </div>
            </div>
            {runes && (
                <div className="runes">
                    {runes.map((r: any, i: number) => (
                        <button type="button" className="btn rune" key={r.key} disabled={busy} onClick={() => doBattleRun(i + 1)}>
                            <b><Icon n={'rune/' + r.key + '.png'} s={22} /> {r.name}</b><small>{r.desc}</small>
                        </button>
                    ))}
                    <button type="button" className="btn rune reroll" disabled={busy} onClick={doReroll}>
                        <b><Icon n="menu/reroll.png" s={22} /> Reroll</b><small>{pending.rerolled ? '50 G' : 'Gratis'}</small>
                    </button>
                </div>
            )}
        </div>
    );

    const PlaceBanner = ({ loc: l, sub }: any) => (
        <div className="pban" style={{ backgroundImage: art(l) }}>
            <span className="pban-in">
                <Icon n={l === 'town' ? 'menu/shop.png' : l === 'home' ? 'menu/home.png' : 'loc/' + l + '.png'} s={20} />{' '}
                {(D.LOCATIONS[l] && D.LOCATIONS[l][0]) || ({ town: 'Pasar', home: 'Rumah' } as any)[l] || l}
                <small>{sub}</small>
            </span>
        </div>
    );

    const StageTab = () => (
        <div className="stageview">
            <div className="stage" ref={stageRef} style={{ backgroundImage: art2(loc) }}>
                <div className="stage-hud">
                    <button type="button" className="chipbtn" onClick={() => setTab('map')}><Icon n="menu/back.png" s={16} /> Peta</button>
                    <span className="chipname"><Icon n={'loc/' + loc + '.png'} s={18} /> {D.LOCATIONS[loc][0]}</span>
                </div>
                <div className={'walker' + (walking ? ' go' : '')} style={{ ['--dx' as any]: dx + 'px' }}>
                    <span className="walkbob"><Sprite dex={(team[0] && team[0].dex) || 1} shiny={team[0] && team[0].shiny} size={78} flip /></span>
                </div>
                <div className="stage-log">{log.slice(-2).map((m, i) => <div key={i}>{m}</div>)}</div>
            </div>
            {battle ? <div className="stage-panel"><BattleCard /></div> : pending ? <div className="stage-panel"><EncounterCard /></div> : null}
        </div>
    );

    const WispTab = () => (
        <div>
            <div className="list">
                {snap.wisps.map((w: any) => (
                    <button type="button" key={w.id} className={'wcard' + (me && w.id === me.id ? ' on' : '')}
                        style={{ borderImageSource: `url(${A2}ui/frame_${w.rarity}.png)` }} onClick={() => setSelWisp(w.id)}>
                        <Sprite dex={w.dex} shiny={w.shiny} size={56} />
                        <div className="winfo">
                            <div><b>{w.name}</b> <span className="dim">#{w.id}</span></div>
                            <div className="dim"><Icon n={'elem/' + w.elem + '.png'} s={16} /> {w.elem} · <Icon n={'rar/' + w.rarity + '.png'} s={16} /> {rl(w.rarity)} · Lv{w.lv}</div>
                            <Bar v={w.hp} max={w.maxhp} />
                            <div className="uhp"><Icon n="status/hp.png" s={14} /> {w.hp}/{w.maxhp} · <Icon n="status/atk.png" s={14} /> {w.atk}</div>
                        </div>
                    </button>
                ))}
            </div>
            {me && (
                <div className="card">
                    <h3><Sprite dex={me.dex} shiny={me.shiny} size={40} /> {me.name} <span className="dim">#{me.id}</span></h3>
                    <div className="dim">Elemen {me.elems.join(' + ')} · Mood {me.mood} · Affection {me.aff}</div>
                    <div className="dim">EXP {me.exp}/{me.need}</div>
                    <div className="row">
                        {team.map((t: any, i: number) => (
                            <button type="button" key={i} className={'btn' + (t && t.id === me.id ? ' primary' : '')} disabled={busy}
                                onClick={() => run(() => api.setTeam(i + 1, me.id))}>Slot {i + 1}</button>
                        ))}
                    </div>
                    <div className="row">
                        <button type="button" className="btn" disabled={busy} onClick={() => cmd('wispinfo ' + me.id)}><Icon n="menu/wisp_info.png" s={18} /> Detail</button>
                        <button type="button" className="btn" disabled={busy} onClick={() => cmd('wisp')}><Icon n="menu/wisp_collection.png" s={18} /> Daftar</button>
                        <button type="button" className="btn" disabled={busy} onClick={() => cmd('give')}><Icon n="menu/feed.png" s={18} /> Beri</button>
                        <button type="button" className="btn danger" disabled={busy} onClick={() => cmd('release ' + me.id)}><Icon n="menu/release.png" s={18} /> Lepas</button>
                    </div>
                </div>
            )}
        </div>
    );

    const CATNAME: any = { 1: 'Battle', 2: 'Wisp', 3: 'Tamer', 4: 'Bahan' };

    const BagTab = () => {
        const items = (snap.bagitems || []).filter((it: any) => it.cat === bagCat);
        return (
            <div>
                <div className="chips">
                    {[1, 2, 3, 4].map((c) => (
                        <button type="button" key={c} className={'pill' + (bagCat === c ? ' on' : '')} onClick={() => { setBagCat(c); setBagSel(null); }}>{CATNAME[c]}</button>
                    ))}
                </div>
                {items.length === 0 && <div className="card dim">Belum ada item di kategori ini.</div>}
                <div className="grid-items">
                    {items.map((it: any) => (
                        <button type="button" key={it.key} className={'item' + (bagSel && bagSel.key === it.key ? ' on' : '')} onClick={() => setBagSel(it)}>
                            <IconFor t={it.name} s={40} />
                            <span className="iname">{stripEmoji(it.name)}</span>
                            <span className="cnt">×{it.n}</span>
                        </button>
                    ))}
                </div>
                {bagSel && (
                    <div className="card">
                        <h3><IconFor t={bagSel.name} s={26} /> {stripEmoji(bagSel.name)}</h3>
                        <div className="dim">{bagSel.rar ? bagSel.rar + ' · ' : ''}jumlah {bagSel.n}{bagSel.sell ? ' · jual ' + bagSel.sell + ' G' : ''}</div>
                        <div className="row">
                            <button type="button" className="btn" disabled={busy} onClick={() => cmd('use ' + bagSel.base)}><Icon n="menu/confirm.png" s={18} /> Pakai</button>
                            {bagSel.sell > 0 && <button type="button" className="btn" disabled={busy} onClick={() => cmd('sell ' + bagSel.base + ' 1')}><Icon n="menu/sell.png" s={18} /> Jual 1</button>}
                            {bagSel.sell > 0 && <button type="button" className="btn" disabled={busy} onClick={() => cmd('sell ' + bagSel.base)}><Icon n="menu/sell.png" s={18} /> Jual semua</button>}
                        </div>
                        {bagSel.cat === 1 && (snap.cat[bagSel.base] || {}).slot && (
                            <div className="row wrap">
                                {snap.wisps.map((w: any) => (
                                    <button type="button" key={w.id} className="btn small" disabled={busy} onClick={() => cmd('equip ' + w.id + ' ' + bagSel.base)}>
                                        <Icon n="menu/equip.png" s={16} /> {w.name} #{w.id}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        );
    };

    const ShopTab = () => {
        if (!shopSel) {
            return (
                <div>
                    <PlaceBanner loc="town" sub="Bazaar Wanderer" />
                    <div className="grid-shops">
                        {(snap.shops || []).map((s: any) => (
                            <button type="button" key={s.key} className={'shopcard' + (s.open ? '' : ' shut')} onClick={() => { setShopSel(s.key); setQty(1); }}>
                                <Icon n={'toko/' + s.key + '.png'} s={48} />
                                <b>{s.name}</b>
                                <span className="dim">{s.kind}</span>
                                <span className={'badge' + (s.open ? ' ok' : '')}>{s.open ? 'Buka' : 'Tutup'}</span>
                            </button>
                        ))}
                    </div>
                    <div className="row">
                        <button type="button" className="btn" disabled={busy} onClick={() => cmd('bazaar')}><Icon n="toko/bazaar.png" s={18} /> Bazaar sekarang</button>
                        <button type="button" className="btn" disabled={busy} onClick={() => setHistOpen(true)}><Icon n="menu/quest.png" s={18} /> Riwayat Bazaar</button>
                    </div>
                    <div className="card"><div className="dim">Jam toko mengikuti waktu WIB. Bazaar hanya buka saat Wanderer datang, 5 menit tiap kedatangan.</div></div>
                </div>
            );
        }
        const sh = (snap.shops || []).find((s: any) => s.key === shopSel) || { stock: [], name: '' };
        return (
            <div>
                <div className="row between">
                    <button type="button" className="btn" onClick={() => setShopSel(null)}><Icon n="menu/back.png" s={18} /> Toko</button>
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd(sh.key)}><Icon n="menu/help.png" s={18} /> Katalog</button>
                </div>
                <div className="card">
                    <h3><Icon n={'toko/' + sh.key + '.png'} s={28} /> {sh.name} <span className="dim">{sh.open ? 'buka' : 'tutup'}</span></h3>
                    <div className="dim">{sh.kind} · {sh.hours}</div>
                </div>
                {sh.stock.map((it: any) => {
                    const nm = snap.cat && snap.cat[it.key] ? snap.cat[it.key].name : it.key;
                    return (
                        <div className="shoprow" key={it.key}>
                            <IconFor t={nm} s={34} />
                            <div className="sinfo"><b>{stripEmoji(nm)}</b><span className="dim">{it.desc || ''}</span></div>
                            <div className="buycol">
                                <div className="stepper">
                                    <button type="button" className="stp" disabled={busy || qty <= 1} onClick={() => setQty((q) => Math.max(1, q - 1))}>-</button>
                                    <span className="stpn">{qty}</span>
                                    <button type="button" className="stp" disabled={busy || qty >= 99} onClick={() => setQty((q) => Math.min(99, q + 1))}>+</button>
                                </div>
                                <button type="button" className="btn primary" disabled={busy || !sh.open} onClick={() => { buyItem(sh.key, it.key, it, qty); }}>
                                    {it.price ? it.price * qty + ' G' : 'Pilih'}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    };

    const MeTab = () => (
        <div>
            <div className="card profile">
                <Icon n="npc/tamer_portrait.png" s={72} cls="portrait" />
                <div>
                    <h3>{snap.name} {snap.active_badge ? <Icon n={'badge/' + snap.active_badge.toLowerCase().replace(/ /g, '') + '.png'} s={22} /> : null}</h3>
                    <div className="dim">Tamer Lv{snap.lv} · EXP {snap.exp}/{snap.need}</div>
                    <div className="dim">
                        <Icon n="status/gold_currency.png" s={14} /> {snap.gold} G · <Icon n="status/stamina.png" s={14} /> {snap.stamina}/20 ·{' '}
                        <Icon n="status/wisp_exp.png" s={14} /> Dex {snap.dex}/52 · Wisp {snap.wisps.length}/50
                    </div>
                </div>
            </div>
            <div className="card">
                <h3><Icon n="menu/home.png" s={22} /> Rumah Lv{snap.house.lv}</h3>
                <div className="buildrow">
                    <Icon n={'build/house_lv_' + Math.min(5, Math.max(1, snap.house.lv)) + '.png'} s={64} />
                    <div className="dim">{snap.house.up ? 'Upgrade ke Lv' + snap.house.up + ' berjalan' : 'Perabot ' + (snap.house.furn || []).length + '/4'}</div>
                </div>
                <div className="row">
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd('rumah')}><Icon n="menu/home.png" s={18} /> Rumah</button>
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd('play')}><Icon n="menu/play.png" s={18} /> Play</button>
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd('rest')}><Icon n="menu/rest.png" s={18} /> Rest</button>
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd('rumah upgrade')}><Icon n="menu/home.png" s={18} /> Upgrade</button>
                </div>
            </div>
            <div className="card">
                <h3><Icon n="menu/breed.png" s={22} /> Nest {snap.nest.lv ? 'Lv' + snap.nest.lv : 'belum dibangun'}</h3>
                <div className="buildrow">
                    <Icon n={'build/' + (snap.nest.lv ? 'nest_lv_' + Math.min(3, snap.nest.lv) : 'unbuilt_construction') + '.png'} s={64} />
                    <div className="dim">{snap.nest.up ? 'Pembangunan berjalan' : snap.nest.breed ? 'Breeding berjalan' : 'Siap untuk breeding bila sudah dibangun'}</div>
                </div>
                <div className="row">
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd('nest')}><Icon n="menu/breed.png" s={18} /> Nest</button>
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd('breed')}><Icon n="menu/confirm.png" s={18} /> Breed</button>
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd(snap.nest.lv ? 'nest upgrade' : 'nest build')}><Icon n="menu/breed.png" s={18} /> {snap.nest.lv ? 'Upgrade Nest' : 'Bangun Nest'}</button>
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd('workbench')}><Icon n="build/workbench.png" s={18} /> Workbench</button>
                </div>
            </div>
            <div className="card">
                <h3><Icon n="menu/wispdex.png" s={22} /> Badge</h3>
                <div className="grid-badge">
                    {BADGES.map((b) => {
                        const own = (snap.badges || []).includes(b.name);
                        return (
                            <button type="button" key={b.name} className={'badgecard' + (own ? '' : ' off')} disabled={busy} onClick={() => cmd('badge')}>
                                <Icon n={'badge/' + b.slug + '.png'} s={40} />
                                <span>{b.name}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
            <div className="card">
                <h3><Icon n="menu/main_menu.png" s={22} /> Menu</h3>
                <div className="row wrap">
                    {[['quest', 'Quest', 'quest'], ['daily', 'Daily', 'daily'], ['pack', 'Pack', 'bag'], ['equipment', 'Equipment', 'equip'], ['toko', 'Toko', 'shop'], ['help', 'Help', 'help']].map(([c, l, ic]) => (
                        <button type="button" key={c} className="btn" disabled={busy} onClick={() => cmd(c)}><Icon n={'menu/' + ic + '.png'} s={18} /> {l}</button>
                    ))}
                </div>
            </div>
            <div className="card">
                <h3><Icon n="menu/notify.png" s={22} /> Notifikasi browser</h3>
                <div className="dim">
                    {notifPerm === 'granted' ? 'Aktif. Kabar baru muncul sebagai notifikasi saat tab ini ada di latar.'
                        : notifPerm === 'denied' ? 'Diblokir browser. Izinkan lewat setelan situs di browser.'
                            : notifPerm === 'unsupported' ? 'Browser ini tidak mendukung notifikasi.'
                                : 'Belum aktif. Saat app tertutup total, notifikasi belum bisa dikirim tanpa server.'}
                </div>
                {notifPerm === 'default' && (
                    <div className="row">
                        <button type="button" className="btn primary" onClick={async () => { try { setNotifPerm(await Notification.requestPermission()); } catch { /* abaikan */ } }}>Nyalakan notifikasi</button>
                    </div>
                )}
            </div>
            <div className="card">
                <h3>Tampilan</h3>
                <div className="row">
                    <button type="button" className={'pill' + (theme === 'dark' ? ' on' : '')} onClick={() => setTheme('dark')}><Icon n="status/weather_night.png" s={18} /> Gelap</button>
                    <button type="button" className={'pill' + (theme === 'light' ? ' on' : '')} onClick={() => setTheme('light')}><Icon n="status/weather_day.png" s={18} /> Terang</button>
                </div>
            </div>
            <div className="card">
                <h3>Mesin</h3>
                <div className="dim">Logika game = engine Python asli (v1.16.6) yang jalan di browser lewat Pyodide. Tampilan ini baru.</div>
                <div className="row">
                    <button type="button" className="btn danger" onClick={async () => {
                        await run(() => api.reset());
                        clearSave(); setLog([]); setBattle(null); setRunes(null); setScreens(null);
                    }}>Reset save</button>
                </div>
            </div>
        </div>
    );

    const HomeTab = () => (
        <div>
            <PlaceBanner loc="home" sub={'Lv' + snap.house.lv} />
            <div className="card">
                <h3><Icon n="menu/home.png" s={22} /> Rumah Lv{snap.house.lv}</h3>
                <div className="buildrow">
                    <Icon n={'build/house_lv_' + Math.min(5, Math.max(1, snap.house.lv)) + '.png'} s={72} />
                    <div className="dim">{snap.house.up ? 'Upgrade ke Lv' + snap.house.up + ' berjalan' : 'Perabot ' + (snap.house.furn || []).length + '/4'}</div>
                </div>
                <div className="row">
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd('rumah')}><Icon n="menu/home.png" s={18} /> Rumah</button>
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd('play')}><Icon n="menu/play.png" s={18} /> Play</button>
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd('rest')}><Icon n="menu/rest.png" s={18} /> Rest</button>
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd('rumah upgrade')}><Icon n="menu/home.png" s={18} /> Upgrade</button>
                </div>
            </div>
            <div className="card">
                <h3><Icon n="menu/breed.png" s={22} /> Nest {snap.nest.lv ? 'Lv' + snap.nest.lv : 'belum dibangun'}</h3>
                <div className="buildrow">
                    <Icon n={'build/' + (snap.nest.lv ? 'nest_lv_' + Math.min(3, snap.nest.lv) : 'unbuilt_construction') + '.png'} s={72} />
                    <div className="dim">{snap.nest.up ? 'Pembangunan berjalan' : snap.nest.breed ? 'Breeding berjalan' : 'Bangun Nest untuk breeding'}</div>
                </div>
                <div className="row">
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd('nest')}><Icon n="menu/breed.png" s={18} /> Nest</button>
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd('breed')}><Icon n="menu/confirm.png" s={18} /> Breed</button>
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd(snap.nest.lv ? 'nest upgrade' : 'nest build')}><Icon n="menu/breed.png" s={18} /> {snap.nest.lv ? 'Upgrade Nest' : 'Bangun Nest'}</button>
                    <button type="button" className="btn" disabled={busy} onClick={() => cmd('workbench')}><Icon n="build/workbench.png" s={18} /> Workbench</button>
                </div>
            </div>
        </div>
    );

    const ActionBar = () => {
        if (battle && !battle.done) return <div className="hint">Bertarung…</div>;
        if (battle && battle.done) {
            return (
                <div className="row center">
                    {battle.win && <button type="button" className="btn primary" disabled={busy} onClick={() => setBattle(null)}><Icon n="menu/capture.png" s={20} /> Tangkap</button>}
                    <button type="button" className="btn" onClick={() => setBattle(null)}>{battle.win ? 'Tutup' : 'Lanjut'}</button>
                </div>
            );
        }
        if (pending && runes) return <div className="hint">Pilih 1 Rune di atas</div>;
        if (pending && !pending.beaten) {
            return (
                <div className="row center">
                    <button type="button" className="btn primary" disabled={busy} onClick={doBattleRoll}><Icon n="menu/battle.png" s={20} /> Battle</button>
                    <button type="button" className="btn" disabled={busy} onClick={doFlee}><Icon n="menu/flee.png" s={20} /> Flee</button>
                </div>
            );
        }
        if (pending) {
            return (
                <div className="row center">
                    {ORBS.map(([kind, label, icon]) => (
                        <button type="button" key={kind} className="btn primary" disabled={busy || !orbCount(kind)} onClick={() => doCatch(kind)}>
                            <Icon n={'item/' + icon + '.png'} s={20} /> {label}<small>×{orbCount(kind)}</small>
                        </button>
                    ))}
                    <button type="button" className="btn" disabled={busy} onClick={doFlee}><Icon n="menu/flee.png" s={20} /></button>
                </div>
            );
        }
        if (isWild(tab)) {
            return (
                <button type="button" className="btn primary wide" disabled={busy} onClick={doExplore}>
                    <Icon n="menu/explore.png" s={22} /> Jelajah {D.LOCATIONS[loc][0]} · 1 stamina
                </button>
            );
        }
        return <div className="hint">Pilih menu di bawah</div>;
    };

    const DOCK: [string, string, string][] = [['map', 'main_menu.png', 'Peta'], ['wisp', 'wisp_collection.png', 'Wisp'], ['bag', 'bag.png', 'Tas'], ['me', 'profile.png', 'Profil']];

    return (
        <div className="app" data-theme={theme}>
            <div className="hud">
                <span className="pill ghost"><Icon n="menu/profile.png" s={18} /> {snap.lv} {snap.name}</span>
                <span className="pill ghost"><Icon n="status/gold_currency.png" s={18} /> {snap.gold}</span>
                <span className="pill ghost"><Icon n="status/stamina.png" s={18} /> {snap.stamina}/20</span>
                <span className="pill ghost"><Icon n={isNight ? 'status/weather_night.png' : 'status/weather_day.png'} s={18} /> {snap.hhmm}</span>
                <button type="button" className="pill ghost bell" aria-label="Notifikasi" onClick={() => setNotifOpen(true)}>
                    <Icon n="menu/notify.png" s={18} />
                    {(snap.notices || []).length > 0 && <b className="dot">{(snap.notices || []).length}</b>}
                </button>
                <button type="button" className="pill ghost menu-btn" onClick={() => cmd('menu')}><Icon n="menu/main_menu.png" s={18} /></button>
            </div>
            <div className="body">
                {tab === 'map' && <MapTab />}
                {tab === 'home' && <HomeTab />}
                {tab === 'town' && <ShopTab />}
                {tab === 'wisp' && <WispTab />}
                {tab === 'bag' && <BagTab />}
                {tab === 'me' && <MeTab />}
                {isWild(tab) && <StageTab />}
            </div>
            <div className="bar-bottom">
                <div className="actbar"><ActionBar /></div>
                <div className="dock">
                    {DOCK.map(([k, ic, label]) => (
                        <button type="button" key={k} className={'dockbtn' + (tab === k ? ' on' : '')} onClick={() => { setTab(k); setShopSel(null); }}>
                            <Icon n={'menu/' + ic} s={24} /><span>{label}</span>
                        </button>
                    ))}
                    <button type="button" className="dockbtn" onClick={() => cmd('quest')}><Icon n="menu/quest.png" s={24} /><span>Quest</span></button>
                </div>
            </div>
            {cut && <Cut />}
            {screens && <Sheet screens={screens} onClose={() => setScreens(null)} onCmd={(c: string) => cmd(c)} busy={busy} />}
            {histOpen && (
                <div className="sheet-wrap" onClick={() => setHistOpen(false)}>
                    <div className="sheet" onClick={(e) => e.stopPropagation()}>
                        <div className="sheet-top">
                            <b>Riwayat Bazaar</b>
                            <button type="button" className="x" onClick={() => setHistOpen(false)}>Tutup</button>
                        </div>
                        <div className="sheet-body">
                            {(snap.bazaar_hist || []).length === 0 && <div className="card dim">Belum ada kedatangan Wanderer yang tercatat.</div>}
                            {(snap.bazaar_hist || []).slice().reverse().map((h: any) => (
                                <div className="card" key={h.slot}>
                                    <div className="row between">
                                        <b>{h.at} WIB</b>
                                        <span className={'badge' + (h.missed ? ' shut' : ' ok')}>{h.missed ? 'terlewat' : 'kamu buka'}</span>
                                    </div>
                                    <div className="dim">{h.day}</div>
                                    {(h.items || []).map((it: any) => (
                                        <div className="srow" key={it.key}>
                                            <IconFor t={it.name} s={20} />
                                            <div>
                                                <div>{stripEmoji(it.name)}</div>
                                                <div className="dim sub">{it.price} G · {rl(it.rarity)}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
            {notifOpen && (
                <div className="sheet-wrap" onClick={() => setNotifOpen(false)}>
                    <div className="sheet" onClick={(e) => e.stopPropagation()}>
                        <div className="sheet-top">
                            <b>Notifikasi</b>
                            <button type="button" className="x" onClick={() => setNotifOpen(false)}>Tutup</button>
                        </div>
                        <div className="sheet-body">
                            {(snap.notices || []).length === 0 && <div className="card dim">Belum ada kabar baru.</div>}
                            {(snap.notices || []).slice().reverse().map((n: any) => (
                                <div className="card notif" key={n.id}>
                                    <Icon n={n.icon || 'menu/notify.png'} s={26} />
                                    <div><b>{n.title}</b><div className="dim">{n.body}</div></div>
                                </div>
                            ))}
                            {(snap.notices || []).length > 0 && (
                                <div className="row">
                                    <button type="button" className="btn" disabled={busy} onClick={() => run(() => api.clearNotices())}>Tandai dibaca</button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
