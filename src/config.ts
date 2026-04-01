// =============================================
// KONFIGURASI BISNIS KDS TRANS
// Ganti data di bawah ini sesuai kebutuhan
// Setelah edit, jalankan: npm run build
// Lalu upload ulang folder /out ke Hostinger
// =============================================

export const BUSINESS = {
  name: "KDS Trans",
  tagline: "Tour & Travel",
  city: "Malang",

  // === NOMOR WHATSAPP ===
  // Format: kode negara + nomor (tanpa + atau 0 di depan)n
  // Contoh: 6281234567890
  whatsapp: "6285143010008", // <-- GANTI NOMOR DI SINI

  // Nomor tampilan (untuk ditampilkan di website)
  whatsappDisplay: "085143010008", // <-- GANTI NOMOR TAMPILAN

  // Pesan default saat klik WhatsApp
  whatsappMessage: "Halo KDS Trans, saya ingin bertanya tentang sewa mobil.",

  // === ALAMAT ===
  address: "Jl. Kendalsari VIII No.9, Tulusrejo",
  district: "Kec. Lowokwaru",
  cityFull: "Kota Malang, Jawa Timur 65100",

  // === JAM OPERASIONAL ===
  hours: "24 Jam, Setiap Hari",

  // === RATING GOOGLE ===
  rating: "5.0",
  reviewCount: "66+",
};

// Helper function — jangan diubah
export const getWhatsAppLink = (customMessage?: string) => {
  const msg = customMessage || BUSINESS.whatsappMessage;
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`;
};
