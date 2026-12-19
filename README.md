# Turnamen Catur FIF

Web penyelenggara turnamen catur untuk Klub Catur FIF. Berjalan sepenuhnya di browser dan bisa di-host gratis di GitHub Pages.

## Format yang didukung

1. **Sistem Swiss**: pairing otomatis per ronde berdasarkan skor dan rating, tanpa pertemuan ulang, bye untuk jumlah ganjil (1 atau ½ poin), keseimbangan warna. Pemain bisa masuk atau mundur di tengah turnamen.
2. **Round robin** (opsi double round robin), dengan tiga cara bertanding:
   - **Jadwal otomatis per ronde** (tabel Berger).
   - **Pairing manual per ronde**: panitia menentukan siapa lawan siapa, dengan bantuan daftar pasangan yang belum bertanding dan tombol isi otomatis.
   - **Bebas urutan (async)**: semua partai dibuat sekaligus, pemain (misalnya dosen yang sibuk) bebas memilih lawan dan waktu main, lalu mencatat hasilnya. Ada filter per pemain, progres, dan batas waktu opsional.
3. **Sistem gugur (bracket eliminasi)**: unggulan berdasarkan rating, bye otomatis untuk unggulan teratas, pemenang otomatis maju, remis diselesaikan dengan tiebreak (blitz/armageddon).

### Fitur lain

- **Lapor hasil sekali ketuk**: kartu papan putih/hitam, ketuk nama pemenang atau REMIS, ada tombol Urungkan, klasemen live di samping, dan tombol "Mulai ronde berikutnya" muncul saat semua hasil masuk.
- **Leaderboard publik** (`#lb-<id>`): podium, klasemen dengan riwayat partai per pemain, penjelasan tiebreak dalam bahasa biasa, ronde yang sedang berjalan. Bagikan lewat link, QR, atau WhatsApp.
- **Tampilan TV** (`#tv-<id>`) dengan 4 tema: Santai, Esports, Anak, Modern.
- **Pendaftaran mandiri** (`#join-<id>`) lewat link/QR sebelum turnamen dimulai.
- **Sertifikat** juara dan peserta: 5 desain (Royal, Klasik, Modern, Esports, desain sendiri dengan latar unggahan), logo, warna, penanda tangan, teks bisa diubah, ubah nama/gelar per pemain, pilih siapa yang dicetak. Unduh PNG, PDF gabungan, atau ZIP.
- **Pemain saya**: daftar pemain tersimpan, impor/ekspor CSV, ambil ke turnamen dengan sekali pilih.
- **Leaderboard klub**: gabungan semua turnamen (jumlah juara, poin, persentase menang).

Klasemen dihitung otomatis. Tiebreak Swiss: Buchholz cut 1, Buchholz, Sonneborn-Berger, jumlah menang. Round robin: Sonneborn-Berger, jumlah menang, plus tabel silang.

## Menyalakan GitHub Pages

Di repo GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**. Setelah 1–2 menit web aktif di `https://wsuryaningrat.github.io/catur-fif/`.

## File

- `index.html`, `style.css`, `app.js`: aplikasi (tampilan dan interaksi).
- `store.js`: penyimpanan (Firebase atau lokal).
- `cert.js`: pembuat sertifikat.
- `engine.js`: mesin pairing, klasemen, dan bracket.
- `config.js`: konfigurasi database bersama (Firebase project `catur-fif`). Isi `null` untuk mode lokal.
- `firestore.rules`: aturan akses Firestore.

## Mode data

- **Mode lokal** (default): data hanya tersimpan di browser yang dipakai. Cocok untuk satu laptop panitia.
- **Mode bersama** (Firebase Firestore, gratis): semua orang yang membuka link melihat data yang sama dan bisa mencatat hasil dari HP masing-masing. Diperlukan untuk round robin async.

## Mengaktifkan data bersama

1. Buka https://console.firebase.google.com, buat project (misalnya `catur-fif`). Google Analytics tidak perlu.
2. Menu **Build → Firestore Database → Create database**, pilih lokasi `asia-southeast2 (Jakarta)`, mode production.
3. Tab **Rules**: salin isi `firestore.rules`, lalu **Publish**.
4. **Project settings → General → Your apps → Web (`</>`)**, daftarkan app, salin objek `firebaseConfig`.
5. Tempel ke `config.js` sebagai `window.FIREBASE_CONFIG = { ... }`, commit, dan push.

Konfigurasi Firebase web memang bersifat publik; keamanan diatur oleh `firestore.rules`. Aturan saat ini: siapa pun boleh melihat (leaderboard publik, TV), tetapi membuat turnamen, mencatat hasil, mendaftar, dan mengubah sertifikat wajib masuk dengan akun Google. Domain `chess.wsningrat.com` dan `wsuryaningrat.github.io` sudah terdaftar di Authentication → Settings → Authorized domains.

## Menjalankan secara lokal

```
python3 -m http.server 8000
```

Lalu buka http://localhost:8000.
