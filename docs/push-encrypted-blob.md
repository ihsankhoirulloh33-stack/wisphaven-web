# Kartu push + blob terenkripsi (rancangan, belum dijalankan)

Status: workflow dan skrip sudah ada di branch `source`, tetapi tidak berjalan dan belum ada kunci, secret, atau akun yang dibuat. Freeze push ke `main` masih berlaku.

Berkas yang sudah ada:
- `scripts/send-push.mjs` - pembuka blob, cek jendela waktu, pengirim.
- `.github/workflows/push.yml` - cron harian 17:00 UTC (00:00 WIB) + `workflow_dispatch`. Salinan isinya ada di `docs/workflow-push.yml`, karena token yang dipakai untuk push belum punya scope `workflow`, jadi file di `.github/workflows/` belum bisa ikut ter-push. Untuk mengaktifkannya nanti: `mkdir -p .github/workflows && cp docs/workflow-push.yml .github/workflows/push.yml` lalu push dengan token yang punya scope `workflow`.

Workflow itu tidak mengirim apa pun selama `WH_SUBS` kosong: semua langkahnya bersyarat `env.WH_SUBS != ''`, dan skripnya sendiri juga keluar dengan status 0 kalau ada secret yang belum diisi.

Tujuan: notifikasi tetap bisa dikirim saat app tertutup total, tanpa server, tanpa akun berbayar, dan tanpa satu pun rahasia di dalam repo.

## 1. Bagian kripto

Langganan push (`endpoint` + `keys.p256dh` + `keys.auth`) adalah rahasia: siapa pun yang memegangnya bisa mengirim notifikasi ke HP Ihsan. Jadi langganan tidak boleh tampil, tidak boleh masuk screenshot, dan tidak boleh disalin mentah.

RSA-OAEP 2048 + SHA-256 hanya bisa membungkus 190 byte, sedangkan JSON langganan biasanya 250-400 byte. Jadi dipakai hibrida:

1. App membuat kunci AES-256-GCM acak (32 byte) untuk sekali pakai.
2. Payload JSON langganan dienkripsi dengan AES-256-GCM. IV 12 byte acak, tag 16 byte.
3. Kunci AES dibungkus dengan RSA-OAEP (SHA-256) memakai kunci publik yang ditanam di app.
4. Hasilnya satu baris base64url.

Yang dipegang siapa:

| Barang | Tempat | Sifat |
| --- | --- | --- |
| Kunci publik RSA (SPKI, base64url) | kode app, `src/pushkey.ts` | publik, aman dilihat |
| Kunci privat RSA (PKCS8, base64) | repo secret `SUB_KEY_PRIVATE` | hanya Ihsan yang pernah melihatnya |
| Blob langganan | repo secret `WH_SUBS`, satu baris per perangkat | aman dilihat, tanpa kunci privat tidak terbuka |
| Kunci VAPID (privat/publik/subject) | repo secret `VAPID_PRIVATE`, `VAPID_PUBLIC`, `VAPID_SUBJECT` | privat tidak pernah ditampilkan |

Kunci privat dibuat di mesin Ihsan, bukan di mesin saya, supaya tidak pernah lewat chat atau file kerja:

```
openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:2048 -out sub.pem
openssl pkey -in sub.pem -pubout -outform DER | base64 -w0 > sub.pub.b64      # untuk app
openssl pkcs8 -topk8 -nocrypt -in sub.pem -outform DER | base64 -w0 > sub.key.b64  # untuk secret
```

`sub.pub.b64` boleh dikirim ke saya (publik). `sub.key.b64` langsung ditempel ke repo secret, lalu dihapus dari disk.

## 2. Format blob

```
WHP1.<wrapped_key>.<iv>.<ciphertext||tag>
```

- `WHP1` — versi format, juga dipakai sebagai AAD AES-GCM. Kalau format berubah, jadi `WHP2`, dan pembaca lama menolak dengan jelas.
- `wrapped_key` — 256 byte, base64url tanpa padding.
- `iv` — 12 byte, base64url.
- `ciphertext||tag` — base64url, 16 byte terakhir adalah tag GCM.

Isi payload (plaintext di dalam AES-GCM):

```json
{"v":1,"label":"HP Ihsan","endpoint":"https://fcm.googleapis.com/...","keys":{"p256dh":"...","auth":"..."},"tz":"Asia/Jakarta","created":"2026-12-11T10:00:00+07:00"}
```

Panjang blob jadi sekitar 500-600 karakter base64url. Aman disalin, aman terlihat orang lain.

## 3. Sisi app (kartu Profil)

- Tombol "Nyalakan notifikasi" tetap seperti sekarang: minta izin, `pushManager.subscribe` dengan `applicationServerKey` = kunci publik VAPID.
- Setelah langganan ada, app langsung mengenkripsi dan menampilkan blob di kotak teks read-only + tombol "Salin kode aman". Tidak ada tombol yang menampilkan JSON mentah.
- Kartu hanya menampilkan status: "Langganan aktif di perangkat ini. Kode aman siap disalin." atau "Belum aktif".
- Yang disimpan di perangkat: objek langganan (memang sudah disimpan browser) dan penanda "sudah pernah menyalin". Tidak ada kunci privat di app.
- WebCrypto butuh konteks aman; GitHub Pages sudah https, jadi tidak ada masalah.

## 4. Sisi pengirim (GitHub Actions)

File `.github/workflows/push.yml`:

```yaml
on:
  schedule: [{ cron: '0 17 * * *' }]   # 00:00 WIB
  workflow_dispatch:
permissions:
  contents: read
jobs:
  push:
    runs-on: ubuntu-latest
    env:
      WH_SUBS: ${{ secrets.WH_SUBS }}
      SUB_KEY_PRIVATE: ${{ secrets.SUB_KEY_PRIVATE }}
      VAPID_PUBLIC: ${{ secrets.VAPID_PUBLIC }}
      VAPID_PRIVATE: ${{ secrets.VAPID_PRIVATE }}
      VAPID_SUBJECT: ${{ secrets.VAPID_SUBJECT }}
    steps:
      - run: echo "Secret belum diisi."
        if: env.WH_SUBS == ''
      - uses: actions/checkout@v4
        if: env.WH_SUBS != ''
      - uses: actions/setup-node@v4
        if: env.WH_SUBS != ''
        with: { node-version: '20' }
      - run: npm install --no-save web-push@3
        if: env.WH_SUBS != ''
      - run: node scripts/send-push.mjs
        if: env.WH_SUBS != ''
```

Cron-nya harian, bukan tiap 10 menit, karena satu-satunya alert sekarang berjam tetap. Jendelanya 30 menit mulai 00:00 WIB: run yang jatuh lewat 00:30 dilewati.

`scripts/send-push.mjs` intinya:

```js
const key = crypto.createPrivateKey({ key: Buffer.from(process.env.SUB_KEY_PRIVATE, 'base64'), format: 'der', type: 'pkcs8' });
function open(blob) {
  const [ver, w, iv, ct] = blob.split('.');
  if (ver !== 'WHP1') throw new Error('versi blob tidak dikenal');
  const aes = crypto.privateDecrypt({ key, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' }, Buffer.from(w, 'base64url'));
  const buf = Buffer.from(ct, 'base64url');
  const tag = buf.subarray(-16), body = buf.subarray(0, -16);
  const d = crypto.createDecipheriv('aes-256-gcm', aes, Buffer.from(iv, 'base64url'));
  d.setAAD(Buffer.from(ver)); d.setAuthTag(tag);
  return JSON.parse(Buffer.concat([d.update(body), d.final()]).toString('utf8'));
}
```

Lalu: `webpush.setVapidDetails(subject, pub, priv)`, untuk setiap baris `WH_SUBS` buka blob, cek jendela waktu, `webpush.sendNotification(sub, JSON.stringify({title, body, tag, url}))`. Balasan 404/410 dicatat "langganan kedaluwarsa" dan dilewati.

Log tidak pernah mencetak endpoint, blob, atau kunci. Yang dicetak hanya label perangkat dan hasil kirim.

## 5. Jendela kirim: telat lebih buruk daripada tidak ada

- Cron GitHub prakteknya sering telat 5-20 menit dari jadwal. Setiap alert punya jendela 30 menit mulai jamnya, dalam WIB.
- Kalau run jatuh di luar jendela itu, alert DILEWATI, bukan dikirim terlambat.
- Daftar sekarang hanya satu: reset harian 00:00 WIB (jendela 00:00-00:30). Jendela Bazaar sengaja belum masuk: telat 10-20 menit membuat alertnya bohong.
- Yang bergantung pada keadaan pemain (stamina penuh, upgrade selesai, Wanderer datang) TIDAK lewat cron: cron tidak punya database dan tidak tahu save siapa pun. Itu tetap dari app yang terbuka (service worker + poll 60 detik).
- Kalau nanti butuh alert berbasis keadaan saat app tertutup, baru perlu tempat menyimpan state: Cloudflare Worker + KV (butuh akun milik Ihsan). Itu keputusan terpisah, tidak sekarang.

## 6. Uji lokal yang sudah lewat (tanpa secret asli, tanpa kirim)

- Tanpa secret: keluar status 0, pesan "Secret belum diisi: ...".
- Di luar jendela: keluar status 0, "Di luar jendela kirim".
- Dengan pasangan kunci uji sekali pakai dan blob uji 716 karakter: blob terbuka, rencana kirim tercetak (`DRY_RUN=1`).
- Blob rusak: dilewati dengan pesan jelas, bukan crash.
- Kirim sungguhan ke layanan push belum diuji: butuh langganan asli dan `web-push` yang hanya dipasang di runner.

## 7. Yang belum diputuskan

- Siapa yang membuat kunci privat (saran: Ihsan, dengan perintah di atas).
- Jam alert mana yang masuk daftar pertama.
- Apakah repo secret diisi manual oleh Ihsan atau oleh saya setelah freeze dicabut dan dia memberi izin.

## 8. Biaya

Rp0 selama repo publik dan pemakaian Actions wajar.
