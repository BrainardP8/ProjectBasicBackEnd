/**
 * ============================================================================
 * src/utils/helpers.js
 * ----------------------------------------------------------------------------
 * Kumpulan fungsi bantu yang tidak menyentuh DOM dan tidak menyimpan state.
 * Semua fungsi di sini harus murni (pure) jika memungkinkan:
 * input → proses → return nilai, tanpa side effect.
 *
 * TODO CHECKLIST
 * [ ] 1. createId()            → membuat id unik untuk setiap transaksi
 * [ ] 2. formatRupiah(value)   → 1250000  →  "Rp1.250.000"
 * [ ] 3. formatDate(isoDate)   → "2026-12-07" → "07 Des 2026"
 * [ ] 4. validateTransaction() → mengembalikan objek error (kosong = valid)
 * ============================================================================
 */

/**
 * Membuat id unik untuk transaksi baru.
 * Petunjuk: browser modern menyediakan `crypto.randomUUID()`.
 * Alternatif tanpa crypto: `txn-${Date.now()}-${Math.random().toString(16).slice(2)}`.
 *
 * @returns {string}
 */
export const createId = () => {
  // TODO 1: return id unik.
  return "";
};

/**
 * Mengubah angka menjadi format mata uang rupiah.
 * Petunjuk:
 *   new Intl.NumberFormat("id-ID", {
 *     style: "currency",
 *     currency: "IDR",
 *     maximumFractionDigits: 0,
 *   }).format(Number(value) || 0)
 *
 * @param {number} value
 * @returns {string} contoh: "Rp1.250.000"
 */
export const formatRupiah = (value) => {
  // TODO 2: return hasil format rupiah.
  return "Rp0";
};

/**
 * Mengubah tanggal ISO (YYYY-MM-DD) menjadi tanggal yang ramah dibaca.
 * Petunjuk: buat `new Date(isoDate)`, lalu gunakan Intl.DateTimeFormat("id-ID").
 * Contoh opsi: { day: "2-digit", month: "short", year: "numeric" }.
 *
 * @param {string} isoDate
 * @returns {string} contoh: "07 Des 2026"
 */
export const formatDate = (isoDate) => {
  // TODO 3: return tanggal yang sudah diformat.
  return "";
};

/**
 * Mengambil tanggal hari ini dalam format YYYY-MM-DD (untuk nilai awal input date).
 * Sudah disediakan agar form langsung terisi tanggal hari ini.
 *
 * @returns {string}
 */
export const getTodayISO = () => {
  const now = new Date();
  const timezoneOffset = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - timezoneOffset).toISOString().slice(0, 10);
};

/**
 * Validasi data transaksi sebelum disimpan.
 *
 * ATURAN VALIDASI (silakan sesuaikan, tetapi konsisten):
 * - type        : wajib "income" atau "expense".
 * - description : wajib, setelah trim minimal 3 karakter, maksimal 60.
 * - amount      : wajib, harus angka terbatas (Number.isFinite), lebih dari 0,
 *                 dan berupa bilangan bulat (tanpa desimal).
 * - category    : wajib dipilih.
 * - date        : wajib, format YYYY-MM-DD, dan merupakan tanggal valid.
 * - note        : opsional, maksimal 140 karakter.
 * - method      : opsional. Jika diisi, pastikan termasuk daftar metode yang ada.
 *
 * Bentuk return:
 *   {}                                  → semua valid
 *   { amount: "Nominal wajib diisi." }  → ada error pada field amount
 *
 * Kunci objek error HARUS sama dengan atribut `name` pada input:
 * type, description, amount, category, date, method, note.
 *
 * @param {{
 *   type: string,
 *   description: string,
 *   amount: number,
 *   category: string,
 *   date: string,
 *   method: string,
 *   note: string
 * }} payload
 * @returns {Record<string, string>}
 */
export const validateTransaction = (payload) => {
  /** @type {Record<string, string>} */
  const errors = {};

  // TODO 4: isi validasi satu per satu.
  // Contoh pola:
  // if (!payload.description || payload.description.trim().length < 3) {
  //   errors.description = "Keterangan minimal 3 karakter.";
  // }
  //
  // Tips: gunakan `Number.isFinite(payload.amount)` dan `payload.amount > 0`.
  // Jangan lupa hapus spasi di awal/akhir teks sebelum disimpan.

  return errors;
};
