# Turnamen Catur FIF

Web penyelenggara turnamen catur untuk Klub Catur FIF. Berjalan sepenuhnya di browser dan bisa di-host gratis di GitHub Pages.

## Format yang didukung

1. **Sistem Swiss**: pairing otomatis per ronde berdasarkan skor dan rating, tanpa pertemuan ulang, bye untuk jumlah ganjil (1 atau ½ poin), keseimbangan warna. Pemain bisa masuk atau mundur di tengah turnamen.
2. **Round robin** (opsi double round robin), dengan tiga cara bertanding:
   - **Jadwal otomatis per ronde** (tabel Berger).
   - **Pairing manual per ronde**: panitia menentukan siapa lawan siapa, dengan bantuan daftar pasangan yang belum bertanding dan tombol isi otomatis.
   - **Bebas urutan (async)**: semua partai dibuat sekaligus, pemain (misalnya dosen yang sibuk) bebas memilih lawan dan waktu main, lalu mencatat hasilnya. Ada filter per pemain, progres, dan batas waktu opsional.
3. **Sistem gugur (bracket eliminasi)**: unggulan berdasarkan rating, bye otomatis untuk unggulan teratas, pemenang otomatis maju, remis diselesaikan dengan tiebreak (blitz/armageddon).

Klasemen dihitung otomatis. Tiebreak Swiss: Buchholz cut 1, Buchholz, Sonneborn-Berger, jumlah menang. Round robin: Sonneborn-Berger, jumlah menang, plus tabel silang.

## File

- `index.html`: aplikasi (tampilan dan logika halaman).
- `engine.js`: mesin pairing, klasemen, dan bracket.
- `config.js`: konfigurasi database bersama (Firebase). Default `null` = mode lokal.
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

Konfigurasi Firebase web memang bersifat publik; keamanan diatur oleh `firestore.rules`. Aturan bawaan membuka akses baca-tulis untuk siapa pun yang membuka web, cukup untuk turnamen internal. Bila perlu, bisa ditingkatkan dengan login Google untuk panitia.

## Menjalankan secara lokal

```
python3 -m http.server 8000
```

Lalu buka http://localhost:8000.
