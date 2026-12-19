/*
  Konfigurasi database bersama (Firebase Firestore + login Google).
  Nilai ini memang publik (aman ditaruh di web); keamanan data diatur oleh firestore.rules.
  Set ke null untuk kembali ke mode lokal (data hanya di browser).
*/
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCLv6OSlZfybkzsVZwURkW-giOhqYp0LLU",
  authDomain: "catur-fif.firebaseapp.com",
  projectId: "catur-fif",
  storageBucket: "catur-fif.firebasestorage.app",
  messagingSenderId: "316740741559",
  appId: "1:316740741559:web:f0132be572bea22c8a2032"
};
