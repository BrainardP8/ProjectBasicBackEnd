/**
 * ============================================================================
 * src/data/state.js
 * ----------------------------------------------------------------------------
 * "Database" sementara aplikasi (in-memory) + seluruh operasi CRUD.
 *
 * ATURAN LAPISAN:
 * - File ini TIDAK BOLEH menyentuh DOM (document, querySelector, alert, dll).
 * - File ini hanya mengelola data dan mengembalikan nilai.
 * - Tampilan membaca data lewat fungsi selectors (getVisibleTransactions,
 *   getSummary), bukan mengubah array secara langsung dari render.js.
 *
 * Bentuk satu objek transaksi:
 * {
 *   id: "uuid",
 *   type: "income" | "expense",
 *   description: "Gaji proyek desain",
 *   amount: 2500000,
 *   category: "Gaji",
 *   date: "2026-12-07",          // YYYY-MM-DD
 *   method: "Transfer Bank",
 *   note: "",
 *   createdAt: "2026-12-07T10:00:00.000Z",
 * }
 *
 * TODO CHECKLIST
 * [ ] 1. addTransaction(payload)
 * [ ] 2. updateTransaction(id, payload)
 * [ ] 3. deleteTransaction(id)
 * [ ] 4. findTransactionById(id)
 * [ ] 5. setFilter(key, value) & resetFilters()
 * [ ] 6. getVisibleTransactions()
 * [ ] 7. getSummary()
 * ============================================================================
 */

import { createId } from "../utils/helpers.js";

/** Pilihan kategori. Samakan dengan <option> di index.html. */
export const CATEGORIES = [
  "Gaji",
  "Bonus",
  "Penjualan",
  "Investasi",
  "Makanan",
  "Transportasi",
  "Tagihan",
  "Belanja",
  "Hiburan",
  "Kesehatan",
  "Lainnya",
];

/** Pilihan metode pembayaran. */
export const PAYMENT_METHODS = ["Tunai", "Transfer Bank", "E-Wallet", "QRIS", "Lainnya"];

/** Label jenis transaksi untuk kebutuhan UI. */
export const TRANSACTION_TYPES = {
  income: "Pemasukan",
  expense: "Pengeluaran",
};

/**
 * State global aplikasi. Satu sumber kebenaran (single source of truth).
 * @type {{
 *   transactions: Array<object>,
 *   filters: { keyword: string, type: string, category: string, sort: string },
 *   editingId: string | null,
 *   isLoading: boolean
 * }}
 */
export const state = {
  transactions: [],
  filters: {
    keyword: "",
    type: "all",
    category: "all",
    sort: "newest",
  },
  editingId: null,
  isLoading: false,
};

/* -------------------------------------------------------------------------- */
/* CRUD                                                                        */
/* -------------------------------------------------------------------------- */

/**
 * Menambahkan transaksi baru ke state.
 *
 * TODO 1:
 *   1. Buat objek baru dengan spread:
 *      const transaction = { ...payload, id: createId(), createdAt: new Date().toISOString() };
 *   2. Masukkan ke array dengan `state.transactions.push(transaction)`.
 *   3. Return objek transaksi yang baru dibuat.
 *
 * @param {object} payload data dari form (tanpa id/createdAt)
 * @returns {object | null} transaksi baru, atau null jika gagal
 */
export const addTransaction = (payload) => {
  // TODO 1: implementasikan.
  return null;
};

/**
 * Memperbarui transaksi berdasarkan id.
 *
 * TODO 2:
 *   1. Cari posisi data dengan `findIndex((item) => item.id === id)`.
 *   2. Jika hasilnya -1, return null.
 *   3. Gabungkan data lama + payload baru dengan spread. Pastikan `id` tetap.
 *   4. Simpan kembali ke state.transactions[index] lalu return hasilnya.
 *
 * @param {string} id
 * @param {object} payload field yang berubah
 * @returns {object | null}
 */
export const updateTransaction = (id, payload) => {
  // TODO 2: implementasikan.
  return null;
};

/**
 * Menghapus transaksi berdasarkan id.
 *
 * TODO 3:
 *   1. Gunakan `filter((item) => item.id !== id)` untuk membuat array baru.
 *   2. Bandingkan panjang array sebelum & sesudah untuk tahu apakah ada yang terhapus.
 *   3. Simpan array baru ke state dan return boolean.
 *
 * @param {string} id
 * @returns {boolean} true jika ada data yang dihapus
 */
export const deleteTransaction = (id) => {
  // TODO 3: implementasikan.
  return false;
};

/**
 * Mencari satu transaksi berdasarkan id.
 * Petunjuk: `state.transactions.find((item) => item.id === id)`.
 *
 * @param {string} id
 * @returns {object | undefined}
 */
export const findTransactionById = (id) => {
  // TODO 4: implementasikan.
  return undefined;
};

/* -------------------------------------------------------------------------- */
/* Editing & filter                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Menandai transaksi yang sedang diedit (null = mode tambah).
 * @param {string | null} id
 */
export const setEditingId = (id) => {
  state.editingId = id;
};

/**
 * Mengubah satu filter tanpa menghapus filter lain.
 * Petunjuk: `state.filters = { ...state.filters, [key]: value };`
 *
 * @param {"keyword" | "type" | "category" | "sort"} key
 * @param {string} value
 */
export const setFilter = (key, value) => {
  // TODO 5a: implementasikan.
};

/**
 * Mengembalikan semua filter ke nilai awal.
 * TODO 5b: buat objek filters baru dengan nilai default.
 */
export const resetFilters = () => {
  // TODO 5b: implementasikan.
};

/* -------------------------------------------------------------------------- */
/* Selectors (dipakai UI untuk membaca data)                                  */
/* -------------------------------------------------------------------------- */

/**
 * Mengembalikan daftar transaksi yang sudah difilter dan diurutkan.
 *
 * ALUR TODO 6:
 *   1. Ambil `keyword`, `type`, `category`, `sort` dari state.filters (destructuring).
 *   2. Salin array: `let result = [...state.transactions]` agar state tidak termutasi.
 *   3. Jika keyword tidak kosong:
 *        gunakan filter + toLowerCase() untuk mencocokkan description DAN note.
 *   4. Jika type !== "all", filter berdasarkan type.
 *   5. Jika category !== "all", filter berdasarkan category.
 *   6. Urutkan SALINAN array (jangan sort state.transactions langsung):
 *        - newest  : tanggal terbaru dulu (bisa bandingkan `date`, lalu `createdAt`)
 *        - oldest  : kebalikannya
 *        - highest : amount terbesar dulu
 *        - lowest  : amount terkecil dulu
 *   7. Return hasil.
 *
 * Tips: `String(a.date).localeCompare(String(b.date))` berguna untuk YYYY-MM-DD.
 *
 * @returns {Array<object>}
 */
export const getVisibleTransactions = () => {
  const { keyword, type, category, sort } = state.filters;
  // TODO 6: implementasikan seluruh alur filter + sort.
  // Sementara mengembalikan array kosong agar aplikasi tetap berjalan.
  return [];
};

/**
 * Menghitung ringkasan keuangan dari SELURUH transaksi (bukan hasil filter).
 *
 * ALUR TODO 7:
 *   1. Gunakan `reduce` untuk menjumlahkan income dan expense.
 *   2. Ingat: `amount` bisa berupa string jika berasal dari input; ubah dengan Number(amount).
 *   3. Hitung balance = income - expense.
 *   4. Return { balance, income, expense, count: state.transactions.length }.
 *
 * @returns {{ balance: number, income: number, expense: number, count: number }}
 */
export const getSummary = () => {
  // TODO 7: implementasikan.
  return { balance: 0, income: 0, expense: 0, count: 0 };
};
