// Menjalankan engine Python asli (7 file) di browser lewat Pyodide.
import { PYSRC } from './pysrc';

const CDN = 'https://cdn.jsdelivr.net/npm/pyodide@314.0.8/';
let py: any = null;
let web: any = null;

export async function bootEngine(onStage: (s: { pct: number; label: string }) => void): Promise<void> {
    onStage({ pct: 4, label: 'menyiapkan mesin' });
    const mod: any = await import(/* @vite-ignore */ CDN + 'pyodide.mjs');
    onStage({ pct: 26, label: 'mengunduh mesin Python' });
    py = await mod.loadPyodide({ indexURL: CDN });
    onStage({ pct: 74, label: 'menulis engine WispHaven' });
    py.FS.mkdirTree('/wh');
    for (const name in PYSRC) py.FS.writeFile('/wh/' + name, PYSRC[name]);
    onStage({ pct: 88, label: 'menyalakan engine' });
    await py.runPythonAsync("import sys; sys.path.insert(0, '/wh'); import engine, web_extra");
    web = py.globals.get('web_extra');
    onStage({ pct: 97, label: 'menyiapkan lembah' });
}

function fn(name: string): any {
    let f: any = null;
    try {
        f = web[name];
    } catch {
        f = null;
    }
    if (typeof f !== 'function') {
        try {
            f = web.getattr(name);
        } catch {
            f = null;
        }
    }
    if (typeof f !== 'function') throw new Error('web_extra.' + name + ' tidak ada');
    return f;
}

function call(name: string, ...args: any[]): string {
    const f = fn(name);
    try {
        return String(f(...args));
    } finally {
        f.destroy();
    }
}

function callJson(name: string, ...args: any[]): any {
    return JSON.parse(call(name, ...args));
}

export const api = {
    boot: (s?: string) => callJson('boot', s || ''),
    dump: () => call('dump'),
    reset: () => callJson('reset'),
    snapshot: () => callJson('snapshot'),
    newGame: (n: string) => callJson('new_game', n),
    pickStarter: (k: string) => callJson('pick_starter', k),
    explore: (loc: string) => callJson('explore', loc),
    battleRoll: () => callJson('battle_roll'),
    battleRun: (rune: number) => callJson('battle_run', rune),
    battleReroll: () => callJson('battle_reroll'),
    catchWisp: (kind: string) => callJson('catch', kind),
    flee: () => callJson('flee'),
    setTeam: (slot: number, id: number) => callJson('set_team', slot, id),
    screen: (cmd: string) => callJson('screen', cmd),
    clearNotices: () => callJson('clear_notices')
};
