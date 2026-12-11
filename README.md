# WispHaven web — source

Source Vite + React + TypeScript untuk https://ihsankhoirulloh33-stack.github.io/wisphaven-web/

Cabang ini (`source`) hanya berisi source. Situs live di-deploy dari cabang `main`, yang isinya hasil build (`index.html`, `assets/`, `a2/`, `sw.js`). Jangan commit hasil build ke cabang ini.

## Struktur

- `src/py/` — engine Python asli (7 file) + `web_extra.py` (lapisan adaptasi web: parse teks engine jadi blok, notifikasi, riwayat bazaar, reroll native).
- `gen_py.py` — membuat `src/pysrc.ts` dari `src/py/*.py`. Jalankan setiap kali file Python diubah.
- `src/engine.ts` — memuat Pyodide dari CDN, menulis file Python ke `/wh`, memanggil fungsi `web_extra` dari JS.
- `src/App.tsx` — seluruh UI (peta, stage, tas, toko, profil, sheet).
- `src/art.tsx` — peta nama → file art (`./a2/...`) + komponen ikon, sprite, bar.
- `src/data.ts` — konstanta data (lokasi, toko, spesies, harga, dll).
- `src/store.ts` — save game di localStorage, dipecah 8000 karakter per key.
- `src/styles.css` — semua gaya.
- `public/a2/` — aset gambar 64px (dipakai apa adanya, tanpa diubah).
- `public/sw.js` — service worker (notifikasi lokal + klik notifikasi).

## Build

```bash
npm install
python3 gen_py.py     # wajib setelah mengubah src/py/*.py
npm run build         # hasil di dist/
```

Buka `dist/` lewat server statis apa pun. Butuh internet saat pertama dibuka (Pyodide diambil dari jsDelivr).

## Deploy

Push isi `dist/` ke cabang `main`. Itu memicu GitHub Pages dan langsung mengganti situs yang dipakai pemain. Jangan deploy saat ada yang sedang main.

## Aturan

- Nama dan istilah game harus sama persis dengan engine asli.
- Jangan ubah 7 file engine Python; perubahan web masuk ke `web_extra.py`.
- Tidak ada emoji di teks UI. Emoji dari engine dibuang saat render (`stripEmoji` di `src/art.tsx`).
- Jangan pernah menyimpan kunci privat atau token di repo ini. Hanya kunci publik (mis. VAPID public key) yang boleh.
