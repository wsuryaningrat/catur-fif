/* Terjemahan antarmuka (EN default, ID opsional).
   Cara kerja: teks antarmuka ditulis dalam bahasa Indonesia di app.js, lalu lapisan ini
   menerjemahkan node teks dan atribut (placeholder/title/aria-label) setelah dirender.
   Nama pemain/turnamen tidak diterjemahkan karena hanya teks yang cocok persis
   (atau cocok dengan pola penuh) yang diganti. */
(function () {
  const KEY = 'caturfif.lang';
  const lang = () => localStorage.getItem(KEY) || 'en';

  const D = {
    // umum
    'Aktif': 'Active', 'Batal': 'Cancel', 'Bagikan': 'Share', 'Simpan': 'Save', 'Hapus': 'Delete', 'Tutup': 'Close', 'Ubah': 'Edit', 'Lihat': 'View', 'Buka': 'Open',
    'Kembali': 'Back', 'Lanjutkan': 'Continue', 'Tambah': 'Add', 'Tambahkan': 'Add', 'Salin': 'Copy', 'Semua': 'All', 'Mulai': 'Start', 'Selesai': 'Finished', 'Selesaikan': 'Finish',
    'Urungkan': 'Undo', 'Duplikat': 'Duplicate', 'Kelola': 'Manage', 'Masuk': 'Sign in', 'Keluar': 'Sign out', 'Daftar': 'Register', 'Hasil': 'Result', 'Main': 'Played',
    'Memuat…': 'Loading…', 'Memuat turnamen…': 'Loading tournament…', 'Menghitung…': 'Calculating…', 'Disalin.': 'Copied.', 'Link disalin.': 'Link copied.',
    'opsional': 'optional', 'Opsi lain': 'More options', 'Ke beranda': 'Home', 'Lipat / buka': 'Collapse / expand', '— pilih —': '— choose —', 'Tanpa tanggal': 'No date',
    // navigasi
    'Turnamen saya': 'My tournaments', 'Turnamen baru': 'New tournament', 'Buat turnamen': 'Create tournament', 'Buat turnamen baru': 'Create new tournament', 'Pemain saya': 'My players',
    'Leaderboard klub': 'Club leaderboard', 'Turnamen publik': 'Public tournaments', 'Turnamen lain di klub': 'Other club tournaments', 'WORKSPACE': 'WORKSPACE',
    'Masuk dengan Google': 'Sign in with Google', 'Unggah data lokal browser ini': "Upload this browser's local data", 'Data bersama aktif': 'Shared data on', 'Mode lokal': 'Local mode',
    'Tersimpan di Firebase, semua perangkat sinkron.': 'Saved in Firebase, synced across devices.', 'Data hanya di browser ini. Lihat README untuk Firebase.': 'Data stays in this browser only. See README for Firebase.',
    'Masuk dengan Google untuk mengelola turnamen kamu': 'Sign in with Google to manage your tournaments', 'Masuk untuk melihat daftar pemain kamu': 'Sign in to see your players',
    'Masuk untuk membuat turnamen dan mencatat hasil. Leaderboard bisa dilihat tanpa masuk.': 'Sign in to create tournaments and record results. Leaderboards are public.',
    'Leaderboard publik tetap bisa dilihat tanpa masuk.': 'Public leaderboards can be viewed without signing in.',
    'Masuk dengan Google dulu untuk menyimpan perubahan.': 'Sign in with Google first to save changes.', 'Akun ini tidak punya izin mengubah data.': 'This account is not allowed to change this data.',
    'Berhasil masuk.': 'Signed in.', 'Sudah keluar.': 'Signed out.', 'Keluar dari akun Google?': 'Sign out of Google?', 'Leaderboard tetap bisa dilihat, tetapi mencatat hasil perlu masuk lagi.': 'Leaderboards stay visible, but recording results needs signing in again.',
    'Mengunggah data lokal…': 'Uploading local data…', 'Semua data lokal sudah ada di database.': 'All local data is already in the database.',
    'Gagal menyimpan. Periksa koneksi atau aturan database.': 'Save failed. Check the connection or database rules.', 'Gagal menyimpan hasil.': 'Could not save the result.',
    // beranda
    'Sertifikat, leaderboard live, dan tampilan TV gratis': 'Certificates, live leaderboard and TV display, free', 'Siap menggelar turnamen berikutnya': 'Ready for the next tournament',
    'Belum ada turnamen aktif.': 'No active tournaments yet.', 'Belum ada turnamen.': 'No tournaments yet.', 'Turnamen yang selesai muncul di sini.': 'Finished tournaments appear here.',
    'Draf': 'Draft', 'Berjalan': 'Running', 'Riwayat': 'History', 'Pembuat': 'Organizer', 'Panitia': 'Organizer', 'Cari turnamen atau panitia…': 'Search tournaments or organizers…',
    'PENDAFTARAN': 'REGISTRATION', 'HASIL AKHIR': 'FINAL RESULT', 'SELESAI': 'FINISHED', 'Live': 'Live', 'Pendaftaran': 'Registration', 'Hasil akhir': 'Final result',
    'Waktu main': 'Play time', 'Fleksibel': 'Flexible', 'Waktu': 'Time', 'mnt': 'min', 'RONDE': 'ROUNDS', 'Ronde': 'Round', 'RONDE BERJALAN': 'CURRENT ROUND', 'TURNAMEN': 'TOURNAMENTS',
    'Buka leaderboard': 'Open leaderboard', 'Lihat leaderboard': 'View leaderboard', 'Lihat podium': 'View podium', 'Lihat hasilnya': 'See results', 'Buka kembali': 'Reopen',
    'Mulai turnamen': 'Start tournament', 'Atur pemain': 'Manage players', 'Hapus turnamen': 'Delete tournament', 'Hapus turnamen?': 'Delete tournament?', 'Hapus permanen': 'Delete permanently',
    'Duplikat dengan pemain yang sama': 'Duplicate with the same players',
    // buat turnamen
    'Nama turnamen': 'Tournament name', 'Contoh: Klub Catur FIF 2027-Jan': 'e.g. FIF Chess Club 2027-Jan', 'Tanggal': 'Date', 'Tempat': 'Venue', 'Format': 'Format', 'Sistem': 'System',
    'Swiss': 'Swiss', 'Round robin': 'Round robin', 'Sistem gugur': 'Knockout', 'Bracket': 'Bracket', 'Lawan seimbang tiap ronde, tidak ada yang gugur': 'Balanced opponents each round, nobody is eliminated',
    'Semua bertemu semua': 'Everyone plays everyone', 'Bracket eliminasi sampai juara': 'Elimination bracket to a champion', 'Cara bertanding': 'Pairing mode',
    'Jadwal otomatis': 'Automatic schedule', 'Jadwal otomatis per ronde': 'Automatic schedule per round', 'Pairing manual': 'Manual pairing', 'Bebas urutan (async)': 'Any order (async)',
    'Pairing manual: panitia menentukan siapa lawan siapa tiap ronde': 'Manual pairing: the organizer sets who plays whom each round',
    'Bebas urutan (async): pemain pilih lawan dan waktu sendiri, cocok untuk dosen yang sibuk': 'Any order (async): players pick their opponent and time, great for busy schedules',
    'Double round robin (bertemu dua kali, tukar warna)': 'Double round robin (meet twice, swap colors)', 'Jumlah ronde': 'Number of rounds', 'Saran: log₂(jumlah pemain) + 1. Bisa diubah nanti.': 'Tip: log₂(players) + 1. Can be changed later.',
    'Waktu (menit)': 'Time (minutes)', 'Waktu per pemain (menit)': 'Time per player (minutes)', 'Tambahan (detik)': 'Increment (seconds)', 'Tambahan per langkah (detik)': 'Increment per move (seconds)',
    'Poin bye': 'Bye points', '1 poin': '1 point', '½ poin': '½ point', 'Batas waktu': 'Deadline', 'Batas waktu semua partai (opsional)': 'Deadline for all games (optional)',
    'Penentu peringkat': 'Tiebreaks', 'Cara cepat': 'Quick start', 'Isi otomatis': 'Auto-fill',
    // pemain
    'Pemain': 'Players', 'PEMAIN': 'PLAYERS', 'Daftar pemain': 'Player list', 'Tambah pemain': 'Add player', 'Nama': 'Name', 'Nama lengkap': 'Full name', 'Rating': 'Rating', 'Rating (opsional)': 'Rating (optional)',
    'Kategori': 'Category', 'Dosen': 'Lecturer', 'Mahasiswa': 'Student', 'Tendik': 'Staff', 'Alumni': 'Alumni', 'Umum': 'General', 'Contoh: Pak Andy Maulana Yusuf': 'e.g. Andy Maulana Yusuf',
    'Tempel banyak nama': 'Paste many names', 'Impor CSV': 'Import CSV', 'Ekspor CSV': 'Export CSV', 'Format CSV': 'CSV format', 'Kolom: nama, rating, kategori. Baris judul boleh ada.': 'Columns: name, rating, category. A header row is fine.',
    'Ambil dari Pemain saya': 'Pick from My players', 'Tambahkan semua': 'Add all', 'Pilih pemain': 'Choose players', 'Pilih semua': 'Select all', 'Cari pemain…': 'Search players…', 'Cari nama…': 'Search name…',
    'Belum ada pemain.': 'No players yet.', 'Belum ada pemain. Tambahkan di samping atau ambil dari Pemain saya.': 'No players yet. Add them alongside or pick from My players.',
    'Belum ada pemain tersimpan. Pemain yang ditambahkan ke turnamen otomatis tersimpan di sini.': 'No saved players yet. Players you add to a tournament are saved here automatically.',
    'Semua pemain tersimpan sudah ada di turnamen ini.': 'All saved players are already in this tournament.', 'Nama ini sudah terdaftar.': 'This name is already registered.', 'Nama ini sudah tersimpan.': 'This name is already saved.',
    'Nama yang sudah terdaftar dilewati.': 'Names already registered were skipped.', 'Hapus baris': 'Delete row', 'mundur': 'withdrawn', 'Pemain terhapus': 'Removed player',
    'Pemain terlambat tetap bisa ditambahkan; ia ikut dipasangkan mulai ronde berikutnya dengan skor 0.': 'Late players can still be added; they are paired from the next round with a score of 0.',
    'Undang pemain': 'Invite players', 'Link pendaftaran': 'Registration link', 'Link pendaftaran mandiri + QR': 'Self-registration link + QR', 'Pemain mendaftar sendiri lewat HP sebelum turnamen dimulai': 'Players register from their phones before the start',
    'Pendaftaran pemain': 'Player registration', 'Daftar sebagai pemain': 'Register as a player', 'Terdaftar!': 'Registered!', 'Pendaftaran sudah ditutup': 'Registration is closed',
    'Pendaftaran otomatis ditutup saat turnamen dimulai.': 'Registration closes automatically when the tournament starts.', 'Turnamen sudah dimulai. Hubungi panitia bila Anda terlambat.': 'The tournament has started. Contact the organizer if you are late.',
    'Pindai dengan kamera HP. Tanpa aplikasi atau akun.': 'Scan with a phone camera. No app or account needed.', 'Pindai QR di layar panitia atau buka': "Scan the QR on the organizer's screen or open",
    // tab turnamen
    'Partai': 'Games', 'Klasemen': 'Standings', 'Sertifikat': 'Certificates', 'Pengaturan': 'Settings', 'Tampilan TV': 'TV display', 'Buka tampilan TV': 'Open TV display', 'Link TV': 'TV link',
    'Leaderboard': 'Leaderboard', 'Leaderboard publik': 'Public leaderboard', 'Link leaderboard': 'Leaderboard link', 'Bagikan leaderboard': 'Share leaderboard', 'Tutup bagikan': 'Close',
    'Link ini selalu menampilkan ronde terbaru dan tidak meminta login.': 'This link always shows the latest round and needs no login.', 'QR tidak bisa dimuat': 'QR could not be loaded', 'WhatsApp': 'WhatsApp',
    'Pemain dan penonton melihat pairing dan klasemen live di HP mereka': 'Players and spectators follow pairings and live standings on their phones',
    'Pairing dan klasemen live untuk layar besar atau proyektor': 'Pairings and live standings for a big screen or projector',
    'Kamu melihat sebagai penonton. Hanya pembuat turnamen': 'You are viewing as a spectator. Only the tournament creator', 'dan panitia yang ditunjuk yang bisa mengubah.': 'and appointed organizers can make changes.',
    // partai
    'Progres partai': 'Game progress', 'PUTIH': 'WHITE', 'HITAM': 'BLACK', 'REMIS': 'DRAW', 'Putih': 'White', 'Hitam': 'Black', 'Remis': 'Draw', '½ Remis': '½ Draw', 'BYE': 'BYE', 'Bye': 'Bye', 'VS': 'VS',
    'Menang': 'Win', 'Kalah': 'Loss', 'Belum': 'Pending', 'MENANG': 'WIN', 'KALAH': 'LOSS', 'BELUM': 'PENDING', 'Belum main': 'Not played', 'Semua pemain': 'All players', 'Semua papan': 'All boards',
    'Papan': 'Board', 'PARTAI': 'GAME', 'PUTARAN': 'LEG', 'Hapus partai ini': 'Delete this game', 'Kosongkan hasil': 'Clear result', 'Tukar warna': 'Swap colors', 'Putih menang WO': 'White wins by forfeit',
    'Hitam menang WO': 'Black wins by forfeit', 'Keduanya tidak hadir': 'Both absent', 'Belum ada partai.': 'No games yet.', 'Tidak ada partai untuk filter ini.': 'No games match this filter.',
    'Ketuk nama pemenang, atau REMIS. Ketuk lagi untuk membatalkan.': 'Tap the winner, or DRAW. Tap again to undo.', 'Semua hasil ronde ini sudah masuk. 🎉': 'All results for this round are in. 🎉',
    'Pemain bebas memilih lawan dan waktu main. Begitu partai selesai, ketuk nama pemenangnya di kartu. Bagikan link agar setiap dosen bisa melapor dari HP.': 'Players choose their opponent and time. When a game ends, tap the winner on its card. Share the link so everyone can report from their phone.',
    'Semua partai selesai!': 'All games finished!', 'Semua pasangan sudah dijadwalkan.': 'All pairs are scheduled.', 'Menunggu pairing…': 'Waiting for pairings…', 'Ronde baru': 'New round', 'Mulai ronde': 'Start round',
    'Susun ronde': 'Build round', 'Simpan ronde': 'Save round', 'Hapus ronde': 'Delete round', 'Ke ronde': 'Go to round', 'Ronde lengkap': 'Round complete', 'Ronde terakhir selesai!': 'Final round finished!',
    'Pairing': 'Pairing', 'Tentukan siapa lawan siapa. Kolom kiri main putih. Yang tidak dipasangkan libur di ronde ini.': 'Set who plays whom. The left column plays white. Unpaired players sit out this round.',
    'Isi minimal satu pasangan.': 'Add at least one pair.', 'Pasangan sudah pernah bertanding': 'This pair has already played', 'Tetap simpan': 'Save anyway',
    'Ada pasangan yang melebihi jumlah pertemuan round robin. Tetap simpan?': 'Some pairs exceed the round robin meetings. Save anyway?',
    'Pairing dibuat, ada pertemuan ulang karena tidak ada pilihan lain.': 'Pairings made, with a rematch because there was no other option.', 'Pairing tidak bisa dibuat. Periksa jumlah pemain aktif.': 'Pairings could not be made. Check the number of active players.',
    'Semua partai dan hasil di ronde ini dihapus. Anda bisa membuat pairing ulang.': 'All games and results in this round will be deleted. You can pair again.',
    'Semua partai dan hasil dihapus permanen. Daftar pemain tetap ada.': 'All games and results will be permanently deleted. The player list stays.',
    'Kembali ke ronde 1?': 'Back to round 1?', 'Kembali ke ronde 1 (hapus semua hasil)': 'Back to round 1 (delete all results)', 'Hapus semua hasil': 'Delete all results', 'Jalankan lagi': 'Run again',
    'Turnamen belum dimulai': 'Tournament not started', 'Turnamen dimulai!': 'Tournament started!', 'Mulai turnamen?': 'Start tournament?', 'Daftar pemain dikunci dan jadwal dibuat.': 'The player list is locked and the schedule is created.',
    'Ronde 1 dimulai. Ketuk nama pemenang saat partai selesai.': 'Round 1 started. Tap the winner when a game ends.', 'Selesaikan turnamen?': 'Finish tournament?', 'Selesaikan sekarang': 'Finish now',
    'Selesaikan & lihat podium': 'Finish & view podium', 'Status menjadi selesai dan podium diumumkan. Hasil masih bisa dikoreksi.': 'Status becomes finished and the podium is announced. Results can still be corrected.',
    'Umumkan juara dan buka podium.': 'Announce the champion and open the podium.', 'Turnamen selesai': 'Tournament finished', 'Bracket berjalan…': 'Bracket in progress…',
    'Remis. Siapa lolos lewat partai tiebreak?': 'Draw. Who advances via tiebreak game?', 'Remis. Siapa lolos tiebreak?': 'Draw. Who wins the tiebreak?', 'Semifinalis': 'Semifinalist',
    'Ketuk nama pemenang. Pemenang otomatis maju ke babak berikutnya. Untuk remis, tekan ½ Remis lalu pilih siapa yang lolos lewat partai tiebreak (blitz/armageddon). Angka kecil = unggulan.': 'Tap the winner; they advance automatically. For a draw, press ½ Draw and pick who wins the tiebreak (blitz/armageddon). Small numbers = seeds.',
    'Hasil masih bisa dikoreksi; klasemen dan sertifikat ikut diperbarui.': 'Results can still be corrected; standings and certificates update too.', 'Partai terakhir': 'Latest games', 'Riwayat partai': 'Game history',
    // klasemen
    'Klasemen sementara': 'Current standings', 'Klasemen akhir': 'Final standings', 'Klasemen live': 'Live standings', 'Diperbarui setiap hasil masuk': 'Updated as results come in',
    'Sementara memimpin': 'Currently leading', 'Podium': 'Podium', 'Menunggu hasil pertama': 'Waiting for the first result', 'PARTAI SELESAI': 'GAMES PLAYED', 'JUARA': 'CHAMPION', 'RUNNER-UP': 'RUNNER-UP',
    'PERINGKAT 3': '3RD PLACE', 'PERINGKAT 1': '1ST PLACE', 'PERINGKAT 2': '2ND PLACE', 'ROUND ROBIN': 'ROUND ROBIN', 'Progres permainan': 'Game progress', 'Tabel silang': 'Crosstable',
    'Partai yang belum dimainkan': 'Games not yet played', 'Tampilkan kolom:': 'Show columns:', 'Tampilkan kolom': 'Show columns', 'Poin': 'Pts', 'POIN': 'PTS', 'M-R-K': 'W-D-L', 'Win rate': 'Win rate', 'Buchholz': 'Buchholz',
    'WR': 'WR', 'BH': 'BH', 'Menang / Remis / Kalah': 'Win / Draw / Loss', 'Persentase menang dari partai yang sudah dimainkan': 'Share of games won among games played',
    'Buchholz: jumlah poin semua lawan, penentu bila poin sama': 'Buchholz: total points of all opponents, used to break ties', 'Partai yang sudah ada hasilnya dari seluruh partai': 'Games with a result out of all games',
    'Ketuk pemain untuk melihat semua partainya': 'Tap a player to see all their games', 'Belum ada jadwal.': 'No games scheduled.', 'Salin klasemen (teks)': 'Copy standings (text)', 'Klasemen disalin.': 'Standings copied.',
    'Excel': 'Excel', 'Unduh Excel': 'Download Excel', 'Menyiapkan file Excel…': 'Preparing Excel file…', 'Gagal membuat file Excel.': 'Could not create the Excel file.', 'putih': 'white', 'hitam': 'black',
    'Sonneborn-Berger': 'Sonneborn-Berger', 'Total skor lawan': "Opponents' total score", 'Skor lawan yang dikalahkan': 'Score of defeated opponents', 'Peringkat': 'Rank', 'Ringkasan': 'Summary',
    'Halaman ini diperbarui otomatis. · Developed by': 'This page updates automatically. · Developed by', 'Diperbarui otomatis · Developed by WHS': 'Updates automatically · Developed by WHS',
    'Turnamen tidak ditemukan.': 'Tournament not found.', 'Turnamen tidak ditemukan': 'Tournament not found', 'Turnamen ini tidak ada atau sudah dihapus.': 'This tournament does not exist or was deleted.',
    'Juara': 'Champion', 'Runner-up': 'Runner-up', 'Turnamen': 'Tournaments', 'Jumlah turnamen': 'Tournaments', '% menang': 'Win %', 'Hall of fame Klub Catur FIF': 'FIF Chess Club hall of fame', 'memimpin klub': 'leads the club',
    'Leaderboard klub terisi setelah ada turnamen yang dimulai.': 'The club leaderboard fills once a tournament has started.',
    'Urutan: jumlah juara 1, juara 2, juara 3, lalu total poin. Pemain dicocokkan berdasarkan nama yang sama persis.': 'Order: number of 1st, 2nd, 3rd places, then total points. Players are matched by exact name.',
    // pengaturan
    'Alamat link': 'Link address', 'Huruf kecil, angka, dan tanda hubung. Link lama dengan kode acak tetap bisa dibuka.': 'Lowercase letters, digits and hyphens. Old random-code links still work.',
    'Panitia tambahan (email Gmail, pisahkan dengan koma)': 'Extra organizers (Gmail addresses, comma separated)', 'kosongkan bila hanya kamu': 'leave empty if only you', 'Pengaturan disimpan.': 'Settings saved.',
    'Background leaderboard': 'Leaderboard background', 'Background podium (3 besar)': 'Podium background (top 3)', 'Gambar latar untuk halaman leaderboard publik dan tampilan TV turnamen ini.': "Background image for this tournament's public leaderboard and TV display.",
    'Dipakai di tab Klasemen, leaderboard publik, dan tampilan TV.': 'Used in the Standings tab, public leaderboard and TV display.', 'Unggah gambar': 'Upload image', 'Ganti gambar': 'Change image', 'Gelapkan gambar': 'Darken image',
    'Pakai juga di tampilan TV': 'Also use on the TV display', 'Unggah gambar podium': 'Upload podium image', 'Ganti gambar podium': 'Change podium image', 'Gambar sendiri': 'Own image', 'Background dihapus.': 'Background removed.',
    'Background podium diganti.': 'Podium background changed.', 'Gambar podium dihapus.': 'Podium image removed.', 'Gambar podium dipasang.': 'Podium image set.', 'Gambar terlalu besar, coba gambar lain.': 'Image too large, try another one.',
    'Papan hijau': 'Green board', 'Biru malam': 'Night blue', 'Marun': 'Maroon', 'Ungu': 'Purple', 'Emas gelap': 'Dark gold', 'Arang': 'Charcoal', 'Santai': 'Casual', 'Anak': 'Kids', 'Esports': 'Esports', 'Modern': 'Modern',
    'Status turnamen': 'Tournament status',
    // sertifikat
    'Desain sertifikat': 'Certificate design', 'Ubah sertifikat': 'Edit certificate', 'Pratinjau sertifikat': 'Certificate preview', 'Teks sertifikat': 'Certificate text', 'Judul': 'Title', 'Subjudul juara': 'Winner subtitle',
    'Subjudul peserta': 'Participant subtitle', 'Kalimat pembuka': 'Opening line', 'Gelar (untuk juara)': 'Title (for winners)', 'Isi untuk juara': 'Text for winners', 'Isi untuk peserta': 'Text for participants',
    'Jumlah juara': 'Number of winners', 'Jumlah penanda tangan': 'Number of signers', 'Penanda tangan': 'Signer', 'Penanda tangan 2': 'Signer 2', 'Jabatan': 'Position', 'Penyelenggara (kaki sertifikat)': 'Organizer (certificate footer)',
    'Logo': 'Logo', 'Hapus logo': 'Remove logo', 'Latar desain': 'Design background', 'Ganti latar': 'Change background', 'Hapus latar': 'Remove background', 'Warna utama': 'Main color', 'Warna teks': 'Text color',
    'Geser posisi nama': 'Name position', 'Nama di sertifikat': 'Name on certificate', 'Kembalikan teks bawaan': 'Restore default text', 'Kata kunci: {nama} {peringkat} {turnamen} {tanggal} {tempat} {poin} {format}': 'Keywords: {nama} (name) {peringkat} (rank) {turnamen} {tanggal} (date) {tempat} (venue) {poin} {format}',
    'Unggah desain sertifikat Anda sendiri (A4 lanskap, misalnya dari Canva) tanpa nama; teks ditimpa otomatis.': 'Upload your own certificate design (A4 landscape, e.g. from Canva) without names; text is overlaid automatically.',
    'Turnamen belum selesai: peringkat di sertifikat masih sementara.': 'Tournament not finished: ranks on certificates are provisional.', 'PNG': 'PNG', 'ZIP': 'ZIP', 'Juara Harapan': 'Honorable mention',
    'P': 'W', 'H': 'B', '♔ P': '♔ W', '♚ H': '♚ B', 'putih ·': 'white ·', 'Semua peserta': 'All participants', 'Desain sendiri': 'Own design', 'Royal biru-emas': 'Royal blue-gold', 'Royal marun': 'Royal maroon',
    'Royal hijau': 'Royal green', 'Klasik emas': 'Classic gold', 'Klasik biru': 'Classic blue', 'Modern hijau': 'Modern green', 'Modern ungu': 'Modern purple', 'Esports gelap': 'Dark esports',
    'Mode lokal: data hanya tersimpan di browser ini.': 'Local mode: data is only saved in this browser.', 'Partai bebas urutan': 'Games in any order'
  };
  const P = [ // pola untuk teks dinamis (seluruh node harus cocok)
    [/^(\d+) dari (\d+) partai selesai \((\d+)%\)$/, '$1 of $2 games played ($3%)'], [/^dari (\d+) partai selesai \((\d+)%\)$/, 'of $1 games played ($2%)'],
    [/^(\d+) dari (\d+) selesai$/, '$1 of $2 played'], [/^(\d+)–(\d+) dari (\d+)$/, '$1–$2 of $3'], [/^dari$/, 'of'], [/^dari (\d+)$/, 'of $1'],
    [/^(.+) memimpin$/, '$1 leads'], [/^(.+) juara!$/, '$1 is champion!'], [/^Ronde (\d+) berjalan$/, 'Round $1 in progress'], [/^Ronde (\d+)$/, 'Round $1'], [/^RONDE (\d+)$/, 'ROUND $1'],
    [/^Papan (\d*)$/, 'Board $1'], [/^PAPAN (\d*)$/, 'BOARD $1'], [/^P(\d+)$/, 'Leg $1'], [/^PARTAI · PUTARAN (\d+)$/, 'GAME · LEG $1'], [/^(\d+(?:½)?|½) poin$/, '$1 pts'],
    [/^sudah dimainkan ·$/, 'played ·'], [/^sudah dimainkan$/, 'played'], [/^belum$/, 'pending'], [/^ belum$/, ' pending'], [/^ sudah dimainkan · $/, ' played · '],
    [/^(\d+) menang, (\d+) remis, (\d+) kalah(.*)$/, '$1 wins, $2 draws, $3 losses$4'], [/^(\d+) pemain$/, '$1 players'], [/^(\d+) turnamen$/, (m, n) => n + ' tournament' + (n == 1 ? '' : 's')], [/^(\d+) turnamen aktif$/, (m, n) => n + ' active tournament' + (n == 1 ? '' : 's')],
    [/^(\d+) pemain tersimpan$/, '$1 saved players'], [/^(\d+) terdaftar$/, '$1 registered'], [/^(\d+) mnt$/, '$1 min'], [/^Lihat partai (.+)$/, 'See games of $1'], [/^Sertakan (.+)$/, 'Include $1'],
    [/^Hapus ronde (\d+)$/, 'Delete round $1'], [/^Juara (\d+)$/, 'Winner #$1'], [/^Gagal masuk: (.*)$/, 'Sign-in failed: $1'], [/^(\d+) data dari browser ini diunggah ke database\.$/, '$1 records from this browser uploaded to the database.'],
    [/^Panitia: (.*)$/, 'Organizer: $1'], [/^Pembuat: (.*)$/, 'Creator: $1'], [/^bebas urutan$/, 'any order'], [/^(.*) · bebas urutan$/, '$1 · any order'], [/^(.*) · Bebas urutan \(async\)$/, '$1 · Any order (async)'],
    [/^(.*) · Jadwal otomatis$/, '$1 · Automatic schedule'], [/^(.*) · Pairing manual$/, '$1 · Manual pairing'], [/^Single round robin$/, 'Single round robin'],
    [/^(\d+) partai masih berjalan$/, '$1 games still in progress'], [/^Semua hasil sudah masuk\. Pairing ronde (\d+)/, 'All results are in. Pairings for round $1'],
    [/^Alamat itu sudah dipakai, diganti menjadi (.*)$/, 'That address is taken, changed to $1'], [/^Salin manual: (.*)$/, 'Copy manually: $1'], [/^(\d+) pemain sudah terdaftar\.$/, '$1 players registered.'],
    [/^(\d+) pemain terdaftar\. Halaman ini otomatis berubah menjadi leaderboard live saat turnamen dimulai\.$/, '$1 players registered. This page turns into a live leaderboard when the tournament starts.'],
    [/^(\d+) pasangan sudah dijadwalkan\. Susun ronde berikutnya\.$/, '$1 pairs scheduled. Build the next round.'], [/^Pasangan yang belum bertanding \((\d+)\)$/, 'Pairs not yet played ($1)'],
    [/^Ambil dari Pemain saya \((\d+)\)$/, 'Pick from My players ($1)'], [/^(\d+)M · (\d+)R · (\d+)K$/, '$1W · $2D · $3L'],
    [/^Pemain \((\d+)\)$/, 'Players ($1)'], [/^SELESAI · PUTARAN (\d+)$/, 'FINISHED · LEG $1'], [/^(.+) menang$/, '$1 wins'], [/^Pratinjau (.+)$/, 'Preview $1'], [/^Ubah (.+)$/, 'Edit $1'],
    [/^Penanda tangan (\d)$/, 'Signer $1'], [/^Unduh PDF, (\d+) pemain$/, 'Download PDF, $1 players'], [/^(\d+) dari (\d+) disertakan$/, '$1 of $2 included'], [/^Juara (\d+) · (.+) poin$/, 'Winner #$1 · $2 pts'],
    [/^Gabungan (\d+) turnamen$/, (m, n) => 'Across ' + n + ' tournament' + (n == 1 ? '' : 's')], [/^(.+) memimpin klub$/, '$1 leads the club'], [/^(\d+)× juara · (.+) poin$/, '$1× champion · $2 pts']
  ];

  // Indonesian weekday/month short names in dates (fmtDate uses id-ID)
  const DAYS = { Min: 'Sun', Sen: 'Mon', Sel: 'Tue', Rab: 'Wed', Kam: 'Thu', Jum: 'Fri', Sab: 'Sat', Minggu: 'Sunday', Senin: 'Monday', Selasa: 'Tuesday', Rabu: 'Wednesday', Kamis: 'Thursday', Jumat: 'Friday', Sabtu: 'Saturday' };
  const MON = { Jan: 'Jan', Feb: 'Feb', Mar: 'Mar', Apr: 'Apr', Mei: 'May', Jun: 'Jun', Jul: 'Jul', Agu: 'Aug', Agt: 'Aug', Sep: 'Sep', Okt: 'Oct', Nov: 'Nov', Des: 'Dec',
    Januari: 'January', Februari: 'February', Maret: 'March', April: 'April', Juni: 'June', Juli: 'July', Agustus: 'August', September: 'September', Oktober: 'October', Desember: 'December' };
  const dateRe = /^(Min|Sen|Sel|Rab|Kam|Jum|Sab|Minggu|Senin|Selasa|Rabu|Kamis|Jumat|Sabtu), (\d{1,2}) ([A-Za-z]+)( \d{4})?$/;

  function tr(raw) {
    const t = raw.trim(); if (!t || !/[a-z]/i.test(t)) return null;
    const lead = raw.slice(0, raw.indexOf(t[0])), tail = raw.slice(raw.lastIndexOf(t[t.length - 1]) + 1);
    if (Object.prototype.hasOwnProperty.call(D, t)) return lead + D[t] + tail;
    const dm = t.match(dateRe); if (dm && MON[dm[3]]) return lead + `${DAYS[dm[1]]}, ${MON[dm[3]]} ${dm[2]}${dm[4] ? ',' + dm[4] : ''}` + tail;
    for (const [re, to] of P) if (re.test(t)) return lead + t.replace(re, to) + tail;
    if (t.includes(' · ')) { // baris gabungan "a · b · c": terjemahkan tiap bagian
      const parts = t.split(' · '); let ch = false;
      const out = parts.map(x => { const y = tr(x); if (y !== null) { ch = true; return y; } const z = x.replace(/^(\d+) pemain$/, '$1 players').replace(/^bisa dilihat siapa saja tanpa login$/, 'visible to anyone, no login'); if (z !== x) ch = true; return z; });
      if (ch) return lead + out.join(' · ') + tail;
    }
    return null;
  }
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  const SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1 };
  const okText = n => n.parentNode && !SKIP[n.parentNode.nodeName] && !n.parentNode.closest('[data-noi18n]');
  function walk(root) {
    if (lang() !== 'en' || !root) return;
    if (root.nodeType === 3) { if (okText(root)) { const n = tr(root.nodeValue); if (n !== null && n !== root.nodeValue) root.nodeValue = n; } return; }
    if (root.nodeType !== 1 || root.closest('[data-noi18n]')) return;
    fixAttrs(root); root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(fixAttrs);
    const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; const list = [];
    while ((n = it.nextNode())) list.push(n);
    list.forEach(walk);
  }
  function fixAttrs(el) { ATTRS.forEach(a => { const v = el.getAttribute && el.getAttribute(a); if (v) { const n = tr(v); if (n !== null && n !== v) el.setAttribute(a, n); } }); }

  const I18N = window.I18N = {
    lang, tr: s => (lang() === 'en' ? (tr(s) ?? s) : s),
    set(l) { localStorage.setItem(KEY, l); location.reload(); },
    toggleHtml() { const l = lang(); return `<span class="langsw" data-noi18n><button data-lang="en" aria-pressed="${l === 'en'}">EN</button><button data-lang="id" aria-pressed="${l === 'id'}">ID</button></span>`; }
  };
  document.documentElement.lang = lang();
  document.addEventListener('click', e => { const b = e.target.closest('[data-lang]'); if (b && b.dataset.lang !== lang()) I18N.set(b.dataset.lang); });
  const start = () => {
    walk(document.body);
    new MutationObserver(ms => { if (lang() !== 'en') return; for (const m of ms) { if (m.type === 'characterData') walk(m.target); else if (m.type === 'attributes') fixAttrs(m.target); else m.addedNodes.forEach(walk); } })
      .observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
