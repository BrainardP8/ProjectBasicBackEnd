/**
 * ============================================================================
 * src/app.js
 * ----------------------------------------------------------------------------
 * Titik masuk aplikasi + event handler.
 *
 * Peran file ini:
 * - Menghubungkan form/tombol di HTML dengan fungsi data & render.
 * - Mengatur alur async (validasi → loading → simpan → render → feedback).
 * - TIDAK menyimpan data sendiri dan TIDAK membuat elemen tabel.
 *
 * TODO CHECKLIST
 * [ ] 1. readFormPayload()      → ambil & normalisasi nilai form
 * [ ] 2. handleSubmit()          → tambah/edit data + try...catch
 * [ ] 3. startEdit(id)           → isi form dengan data yang dipilih
 * [ ] 4. handleDelete(id)        → konfirmasi + hapus + render ulang
 * [ ] 5. (opsional) load awal dengan simulateFetchTransactions()
 *
 * URUTAN BELAJAR YANG DISARANKAN
 *   helpers.js → state.js → asyncSim.js → render.js → app.js
 * ============================================================================
 */

import {
  state,
  addTransaction,
  updateTransaction,
  deleteTransaction,
  findTransactionById,
  setEditingId,
  setFilter,
  resetFilters,
  getVisibleTransactions,
  getSummary,
} from "./data/state.js";
import { getTodayISO, validateTransaction } from "./utils/helpers.js";
import { simulateSaveTransaction, simulateDeleteTransaction } from "./utils/asyncSim.js";
import {
  renderSummary,
  renderTransactions,
  showFieldErrors,
  clearFieldErrors,
  setFormMode,
  setFormLoading,
  setTableLoading,
  showToast,
  announce,
} from "./ui/render.js";

/* -------------------------------------------------------------------------- */
/* Referensi elemen                                                           */
/* -------------------------------------------------------------------------- */

const form = document.querySelector("#transaction-form");
const tableBody = document.querySelector("#transaction-list");
const formError = document.querySelector("#form-error");

const searchInput = document.querySelector("#search-input");
const filterType = document.querySelector("#filter-type");
const filterCategory = document.querySelector("#filter-category");
const sortBy = document.querySelector("#sort-by");
const resetFiltersButton = document.querySelector("#reset-filters-button");
const cancelEditButton = document.querySelector("#cancel-edit-button");

/* -------------------------------------------------------------------------- */
/* Helper UI                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Render ulang bagian yang bergantung pada state.
 * Fungsi ini sudah disediakan — cukup panggil setelah state berubah.
 */
const refreshUI = () => {
  renderSummary(getSummary());
  renderTransactions(getVisibleTransactions(), { editingId: state.editingId });
};

/* -------------------------------------------------------------------------- */
/* 1. Membaca form                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Mengambil nilai form dan mengubahnya ke tipe data yang benar.
 *
 * TODO 1:
 *   - Gunakan `new FormData(form)` atau `form.elements.namedItem(...)`.
 *   - trim() semua teks (description, category, method, note).
 *   - amount wajib diubah menjadi Number: `Number(rawAmount)`.
 *   - Ambil radio type yang checked:
 *       form.querySelector('input[name="type"]:checked')?.value
 *   - Return objek dengan bentuk:
 *     { type, description, amount, category, date, method, note }
 *
 * Contoh awal:
 *   const data = Object.fromEntries(new FormData(form));
 *   return { ...data, description: data.description.trim(), amount: Number(data.amount) };
 *
 * @returns {{ type: string, description: string, amount: number, category: string, date: string, method: string, note: string }}
 */
const readFormPayload = () => {
  // TODO 1: implementasikan.
  return {
    type: "",
    description: "",
    amount: 0,
    category: "",
    date: "",
    method: "",
    note: "",
  };
};

/* -------------------------------------------------------------------------- */
/* 2. Submit (tambah / edit)                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Alur submit:
 *   preventDefault → baca form → validasi → tampilkan error (jika ada)
 *   → loading → await simulateSaveTransaction → tambah/update state
 *   → reset form → render ulang → toast sukses
 *   → catch(error) → toast error → finally loading off
 *
 * TODO 2:
 *   - Setelah `await simulateSaveTransaction(payload)`, tentukan:
 *       state.editingId ? updateTransaction(state.editingId, payload)
 *                        : addTransaction(payload);
 *   - Setelah berhasil:
 *       setEditingId(null);
 *       setFormMode({ mode: "create" });
 *       refreshUI();
 *       showToast("Transaksi berhasil disimpan.", "success");
 *       announce("Transaksi berhasil disimpan.");
 *   - Di blok catch, tampilkan error.message.
 *   - Blok finally WAJIB mematikan loading.
 */
const handleSubmit = async (event) => {
  event.preventDefault();

  clearFieldErrors();
  if (formError) {
    formError.hidden = true;
    formError.textContent = "";
  }

  const payload = readFormPayload();
  const errors = validateTransaction(payload);

  if (Object.keys(errors).length > 0) {
    showFieldErrors(errors);
    showToast("Periksa kembali field yang ditandai.", "error", "Validasi gagal");
    return;
  }

  try {
    setFormLoading(true);
    await simulateSaveTransaction(payload);

    // TODO 2: simpan ke state (tambah atau update) lalu refresh tampilan.
    // addTransaction(payload); / updateTransaction(state.editingId, payload);
  } catch (error) {
    showToast(error.message || "Terjadi kesalahan tak terduga.", "error", "Gagal menyimpan");
  } finally {
    setFormLoading(false);
  }
};

/* -------------------------------------------------------------------------- */
/* 3. Edit                                                                    */
/* -------------------------------------------------------------------------- */

/**
 * Memasuki mode edit.
 *
 * TODO 3:
 *   1. const transaction = findTransactionById(id);
 *   2. Jika tidak ditemukan: showToast("Transaksi tidak ditemukan.", "error") dan return.
 *   3. setEditingId(id);
 *   4. setFormMode({ mode: "edit", transaction });
 *   5. announce(`Mengedit transaksi ${transaction.description}.`);
 *
 * @param {string} id
 */
const startEdit = (id) => {
  // TODO 3: implementasikan.
};

/* -------------------------------------------------------------------------- */
/* 4. Hapus                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Menghapus transaksi dengan konfirmasi.
 *
 * TODO 4:
 *   - Di dalam try, setelah `await simulateDeleteTransaction(id)`:
 *       deleteTransaction(id);
 *       Jika state.editingId === id → setEditingId(null) + setFormMode({ mode: "create" });
 *       refreshUI();
 *       showToast("Transaksi dihapus.", "success");
 *   - catch → showToast(error.message, "error");
 *   - finally → setTableLoading(false).
 *
 * @param {string} id
 */
const handleDelete = async (id) => {
  const transaction = findTransactionById(id);
  const description = transaction?.description ?? "transaksi ini";

  if (!window.confirm(`Hapus "${description}" dari catatan?`)) return;

  try {
    setTableLoading(true);
    await simulateDeleteTransaction(id);

    // TODO 4: hapus dari state, rapikan mode edit, refreshUI(), lalu toast.
  } catch (error) {
    showToast(error.message || "Gagal menghapus transaksi.", "error", "Gagal menghapus");
  } finally {
    setTableLoading(false);
  }
};

/* -------------------------------------------------------------------------- */
/* Event handler                                                              */
/* -------------------------------------------------------------------------- */

/**
 * Event delegation: satu listener untuk semua tombol aksi di tabel.
 * Tombol dari render.js harus punya data-action="edit" | "delete" dan data-id.
 *
 * @param {MouseEvent} event
 */
const handleTableClick = async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const { action, id } = button.dataset;

  if (action === "edit") {
    startEdit(id);
  }

  if (action === "delete") {
    await handleDelete(id);
  }
};

/**
 * Membaca ketiga filter + keyword, menyimpannya ke state, lalu render ulang.
 * Wiring ini sudah disediakan; logika filter ada di state.js.
 */
const handleFilterChange = () => {
  setFilter("keyword", searchInput.value.trim());
  setFilter("type", filterType.value);
  setFilter("category", filterCategory.value);
  setFilter("sort", sortBy.value);
  refreshUI();
};

/**
 * Mengembalikan filter ke kondisi awal.
 */
const handleResetFilters = () => {
  resetFilters();
  searchInput.value = "";
  filterType.value = "all";
  filterCategory.value = "all";
  sortBy.value = "newest";
  refreshUI();
  announce("Semua filter telah direset.");
};

/**
 * Membatalkan mode edit.
 */
const handleCancelEdit = () => {
  setEditingId(null);
  setFormMode({ mode: "create" });
  announce("Mode edit dibatalkan.");
};

/* -------------------------------------------------------------------------- */
/* Inisialisasi                                                               */
/* -------------------------------------------------------------------------- */

const init = () => {
  // Isi tanggal hari ini jika browser belum mengisinya.
  const dateInput = form.elements.namedItem("date");
  if (dateInput instanceof HTMLInputElement && !dateInput.value) {
    dateInput.value = getTodayISO();
  }

  // Tampilan awal (masih kosong sebelum TODO di state/render selesai).
  refreshUI();

  form.addEventListener("submit", handleSubmit);
  tableBody.addEventListener("click", handleTableClick);

  searchInput.addEventListener("input", handleFilterChange);
  filterType.addEventListener("change", handleFilterChange);
  filterCategory.addEventListener("change", handleFilterChange);
  sortBy.addEventListener("change", handleFilterChange);

  resetFiltersButton.addEventListener("click", handleResetFilters);
  cancelEditButton.addEventListener("click", handleCancelEdit);

  // TODO opsional: hilangkan error field saat user mulai mengetik.
  // form.addEventListener("input", (event) => {
  //   const field = event.target.name;
  //   event.target.removeAttribute("aria-invalid");
  //   document.querySelector(`[data-error-for="${field}"]`).textContent = "";
  // });

  // TODO opsional: muat data awal secara async.
  // const initialData = await simulateFetchTransactions([...]);
};

init();
