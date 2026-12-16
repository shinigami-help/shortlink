// Daftar mapping custom slug dan URL tujuan.
// 1. Tautan permanen : "slug": "https://url-tujuan.com",
// 2. Tautan berbatas : "slug": { url: "https://url-tujuan.com", expires: "YYYY-MM-DD" },
const SHORT_LINKS = {
  "github": "https://github.com",
  "docs": "https://pages.github.com",
  "promo": {
    url: "https://contoh.com/halaman-penawaran-spesial",
    expires: "2026-12-31"
  },
  "event-lama": {
    url: "https://contoh.com/webinar",
    expires: "2025-01-15"
  }
};
