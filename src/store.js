// Save game di localStorage, dipecah per 8000 karakter supaya tidak kena batas satu key.
const CHUNK = 8000;
const NKEY = 'whw.sv.n';
const PKEY = 'whw.sv.';
export function loadSave() {
    try {
        const n = parseInt(localStorage.getItem(NKEY) || '0', 10) || 0;
        if (n > 0) {
            let out = '';
            for (let i = 0; i < n; i++)
                out += localStorage.getItem(PKEY + i) || '';
            return out;
        }
        return (localStorage.getItem('whw.sv0.v1') || '') + (localStorage.getItem('whw.sv1.v1') || '');
    }
    catch {
        return '';
    }
}
export function saveSave(s) {
    try {
        const n = Math.max(1, Math.ceil(s.length / CHUNK));
        let i = 0;
        for (; i < n; i++)
            localStorage.setItem(PKEY + i, s.slice(i * CHUNK, (i + 1) * CHUNK));
        for (; i < n + 64 && localStorage.getItem(PKEY + i) != null; i++)
            localStorage.removeItem(PKEY + i);
        localStorage.setItem(NKEY, String(n));
        return true;
    }
    catch {
        return false;
    }
}
export function clearSave() {
    try {
        const n = parseInt(localStorage.getItem(NKEY) || '0', 10) || 0;
        for (let i = 0; i < n + 64; i++)
            localStorage.removeItem(PKEY + i);
        localStorage.removeItem(NKEY);
        localStorage.removeItem('whw.sv0.v1');
        localStorage.removeItem('whw.sv1.v1');
    }
    catch {
        /* abaikan */
    }
}
