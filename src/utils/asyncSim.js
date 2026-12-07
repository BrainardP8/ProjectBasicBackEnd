/**
 * ============================================================================
 * src/utils/asyncSim.js
 * ----------------------------------------------------------------------------
 * Simulasi proses asynchronous (seolah-olah sedang memanggil REST API).
 *
 * TUJUAN LATIHAN
 * - Memahami bahwa operasi data butuh waktu (tidak instan).
 * - Melatih async/await, Promise, timer, dan try...catch.
 * - Minggu depan, isi fungsi-fungsi ini tinggal diganti `fetch(...)` ke API
 *   tanpa harus mengubah alur UI terlalu banyak.
 *
 * TODO CHECKLIST
 * [ ] 1. simulateSaveTransaction(payload)
 * [ ] 2. simulateDeleteTransaction(id)
 * [ ] 3. simulateFetchTransactions(initialData) — opsional, untuk simulasi load awal
 * ============================================================================
 */

/**
 * Menunggu selama `ms` milidetik. SUDAH DISEDIAKAN sebagai contoh Promise + timer.
 *
 * Contoh pemakaian:
 *   await simulateDelay(800);
 *   console.log("800 ms kemudian");
 *
 * @param {number} ms
 * @returns {Promise<void>}
 */
export const simulateDelay = (ms = 700) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

/**
 * Simulasi menyimpan transaksi ke "server".
 *
 * TODO 1:
 *   1. `await simulateDelay(800);`
 *   2. Validasi sisi "server": jika payload kosong atau amount <= 0,
 *      lempar error dengan `throw new Error("Data transaksi tidak valid.")`.
 *   3. Return salinan payload: `return { ...payload };`
 *      (Di Week 2, ini akan menjadi `return response.json();`.)
 *
 * Kenapa perlu delay? Agar kamu bisa melihat dan menguji state loading,
 * tombol disabled, serta alur try...catch di app.js.
 *
 * @param {object} payload
 * @returns {Promise<object>}
 */
export const simulateSaveTransaction = async (payload) => {
  // TODO 1: implementasikan.
  return payload;
};

/**
 * Simulasi menghapus transaksi di "server".
 *
 * TODO 2:
 *   1. `await simulateDelay(500);`
 *   2. Jika id kosong, `throw new Error("ID transaksi tidak ditemukan.")`.
 *   3. Return true.
 *
 * Di Week 2: `await fetch(`/api/transactions/${id}`, { method: "DELETE" });`
 *
 * @param {string} id
 * @returns {Promise<boolean>}
 */
export const simulateDeleteTransaction = async (id) => {
  // TODO 2: implementasikan.
  return true;
};

/**
 * Simulasi mengambil daftar transaksi dari "server" saat halaman dibuka.
 * Opsional — bisa dipakai di init() app.js sebelum render pertama.
 *
 * TODO 3:
 *   1. `await simulateDelay(900);`
 *   2. Return salinan data: `return [...initialData];`
 *   3. Di Week 2: `const response = await fetch("/api/transactions"); return response.json();`
 *
 * @template T
 * @param {T[]} initialData
 * @returns {Promise<T[]>}
 */
export const simulateFetchTransactions = async (initialData = []) => {
  // TODO 3: implementasikan.
  return [];
};
