#!/usr/bin/env node
// Pengirim push terjadwal WispHaven. Rancangan lengkap: docs/push-encrypted-blob.md
//
// Aturan main:
// - Tidak pernah mencetak secret, blob, atau endpoint.
// - Kalau secret belum lengkap: keluar dengan status 0 tanpa mengirim apa pun.
// - Alert hanya dikirim di dalam jendela waktunya. Lewat jendela = dilewati, bukan dikirim terlambat.
//
// Variabel lingkungan:
//   WH_SUBS          satu blob per baris, boleh diakhiri "|label perangkat"
//   SUB_KEY_PRIVATE  kunci privat RSA (PKCS8 DER, base64)
//   VAPID_PUBLIC, VAPID_PRIVATE, VAPID_SUBJECT
//   IGNORE_WINDOW=1  uji manual: lewati cek jendela
//   DRY_RUN=1        uji manual: buka blob dan cetak rencana kirim, tanpa menghubungi layanan push

import crypto from 'node:crypto';

const WIB_MS = 7 * 3600 * 1000;
const APP_URL = 'https://ihsankhoirulloh33-stack.github.io/wisphaven-web/';

// Daftar alert. Hanya yang jamnya pasti boleh di sini.
const ALERTS = [
    {
        id: 'reset-harian',
        hourWib: 0,
        minuteWib: 0,
        windowMinutes: 30,
        title: 'WispHaven',
        body: 'Hari baru: Quest baru sudah muncul dan stok Bazaar direset. Cek juga Daily.',
        tag: 'wh-reset-harian',
    },
];

const REQUIRED = ['WH_SUBS', 'SUB_KEY_PRIVATE', 'VAPID_PUBLIC', 'VAPID_PRIVATE', 'VAPID_SUBJECT'];

function log(...args) {
    console.log(...args);
}

function openBlob(blob, privateKey) {
    const parts = String(blob).trim().split('.');
    if (parts.length !== 4) throw new Error('bentuk blob tidak dikenal');
    const [ver, wrapped, iv, body] = parts;
    if (ver !== 'WHP1') throw new Error('versi blob tidak dikenal: ' + ver);
    const aesKey = crypto.privateDecrypt(
        { key: privateKey, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' },
        Buffer.from(wrapped, 'base64url'),
    );
    const buf = Buffer.from(body, 'base64url');
    if (buf.length < 17) throw new Error('isi blob terlalu pendek');
    const tag = buf.subarray(buf.length - 16);
    const cipher = buf.subarray(0, buf.length - 16);
    const d = crypto.createDecipheriv('aes-256-gcm', aesKey, Buffer.from(iv, 'base64url'));
    d.setAAD(Buffer.from(ver));
    d.setAuthTag(tag);
    const plain = Buffer.concat([d.update(cipher), d.final()]).toString('utf8');
    return JSON.parse(plain);
}

function minutesOfDayWib(date) {
    const t = new Date(date.getTime() + WIB_MS);
    return t.getUTCHours() * 60 + t.getUTCMinutes();
}

function alertInWindow(alert, minutesNow) {
    const start = alert.hourWib * 60 + alert.minuteWib;
    return minutesNow >= start && minutesNow < start + alert.windowMinutes;
}

async function main() {
    const missing = REQUIRED.filter((k) => !(process.env[k] || '').trim());
    if (missing.length) {
        log('Secret belum diisi: ' + missing.join(', ') + '. Tidak ada yang dikirim.');
        return 0;
    }

    const subs = (process.env.WH_SUBS || '')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
            const [blob, label] = line.split('|');
            return { blob: blob.trim(), label: (label || 'perangkat').trim() };
        });
    if (!subs.length) {
        log('WH_SUBS kosong. Tidak ada yang dikirim.');
        return 0;
    }

    const ignoreWindow = (process.env.IGNORE_WINDOW || '') === '1';
    const dryRun = (process.env.DRY_RUN || '') === '1';
    const now = new Date();
    const minutesNow = minutesOfDayWib(now);
    const due = ALERTS.filter((a) => alertInWindow(a, minutesNow));

    log('Waktu WIB ' + String(Math.floor(minutesNow / 60)).padStart(2, '0') + ':' + String(minutesNow % 60).padStart(2, '0'));
    if (!due.length && !ignoreWindow) {
        log('Di luar jendela kirim. Dilewati, tidak ada yang dikirim.');
        return 0;
    }
    const alerts = ignoreWindow && !due.length ? [ALERTS[0]] : due;

    let privateKey;
    try {
        privateKey = crypto.createPrivateKey({
            key: Buffer.from(process.env.SUB_KEY_PRIVATE, 'base64'),
            format: 'der',
            type: 'pkcs8',
        });
    } catch {
        log('SUB_KEY_PRIVATE tidak bisa dibaca sebagai kunci PKCS8. Tidak ada yang dikirim.');
        return 0;
    }

    let webpush = null;
    if (!dryRun) {
        webpush = (await import('web-push')).default;
        webpush.setVapidDetails(process.env.VAPID_SUBJECT, process.env.VAPID_PUBLIC, process.env.VAPID_PRIVATE);
    }

    let sent = 0;
    let skipped = 0;
    let failed = 0;

    for (const { blob, label } of subs) {
        let sub;
        try {
            sub = openBlob(blob, privateKey);
        } catch (e) {
            failed += 1;
            log('[' + label + '] blob tidak bisa dibuka: ' + (e.message || 'gagal') + '. Dilewati.');
            continue;
        }
        for (const alert of alerts) {
            const payload = JSON.stringify({ title: alert.title, body: alert.body, tag: alert.tag, url: APP_URL });
            if (dryRun) {
                log('[' + label + '] rencana kirim "' + alert.id + '" (' + alert.body.length + ' karakter). Tidak dikirim (DRY_RUN).');
                sent += 1;
                continue;
            }
            try {
                await webpush.sendNotification({ endpoint: sub.endpoint, keys: sub.keys }, payload, { TTL: 3600, urgency: 'normal' });
                sent += 1;
                log('[' + label + '] terkirim: ' + alert.id);
            } catch (e) {
                const code = e && e.statusCode;
                if (code === 404 || code === 410) {
                    skipped += 1;
                    log('[' + label + '] langganan kedaluwarsa, dilewati. Hapus baris ini dari WH_SUBS.');
                } else {
                    failed += 1;
                    log('[' + label + '] gagal kirim ' + alert.id + ': status ' + (code || 'tidak diketahui'));
                }
            }
        }
    }

    log('Selesai. terkirim=' + sent + ' dilewati=' + skipped + ' gagal=' + failed);
    return 0;
}

main()
    .then((code) => process.exit(code))
    .catch((e) => {
        log('Berhenti karena kesalahan: ' + (e && e.message ? e.message : 'tidak diketahui'));
        process.exit(1);
    });
