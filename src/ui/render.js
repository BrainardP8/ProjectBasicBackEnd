/**
 * ============================================================================
 * src/ui/render.js
 * ----------------------------------------------------------------------------
 * Semua fungsi yang menyentuh DOM: membaca state → menulis ke layar.
 *
 * PRINSIP KEAMANAN (WAJIB)
 * ❌ JANGAN: tbody.innerHTML = `<td>${transaction.description}</td>`
 * ✅ LAKUKAN: const td = document.createElement("td");
 *             td.textContent = transaction.description;
 *
 * textContent otomatis mengubah teks user menjadi teks biasa, sehingga tag
 * seperti <img onerror=...> tidak akan dieksekusi (mencegah DOM-based XSS).
 *
 * TODO CHECKLIST
 * [ ] 1. renderSummary(summary)
 * [ ] 2. renderTransactions(transactions, { editingId })
 * [ ] 3. showFieldErrors(errors)
 * [ ] 4. clearFieldErrors()
 * [ ] 5. setFormMode({ mode, transaction })
 *
 * SUDAH DISEDIAKAN (boleh langsung dipakai):
 * - setFormLoading(), setTableLoading(), showToast(), announce()
 * ============================================================================
 */

import { formatRupiah, formatDate, getTodayISO } from "../utils/helpers.js";
import { TRANSACTION_TYPES } from "../data/state.js";

/**
 * Referensi elemen yang sering dipakai.
 * Semua id ini sudah tersedia di index.html.
 */
const nodes = {
  balance: document.querySelector("#summary-balance"),
  income: document.querySelector("#summary-income"),
  expense: document.querySelector("#summary-expense"),
  transactionCount: document.querySelector("#transaction-count"),

  tableBody: document.querySelector("#transaction-list"),
  emptyState: document.querySelector("#empty-state"),
  tableLoading: document.querySelector("#table-loading"),
  tableShell: document.querySelector(".table-shell"),
  liveRegion: document.querySelector("#live-region"),

  form: document.querySelector("#transaction-form"),
  formTitle: document.querySelector("#form-title"),
  formKicker: document.querySelector("#form-kicker"),
  formError: document.querySelector("#form-error"),
  editModeBadge: document.querySelector("#edit-mode-badge"),
  submitButton: document.querySelector("#submit-button"),
  submitLabel: document.querySelector("#submit-label"),
  cancelButton: document.querySelector("#cancel-edit-button"),

  toastRegion: document.querySelector("#toast-region"),
};

/* -------------------------------------------------------------------------- */
/* 1. Ringkasan                                                               */
/* -------------------------------------------------------------------------- */

/**
 * Menampilkan ringkasan keuangan ke tiga kartu di bagian atas.
 *
 * TODO 1:
 *   - nodes.balance.textContent = formatRupiah(summary.balance);
 *   - nodes.income.textContent  = formatRupiah(summary.income);
 *   - nodes.expense.textContent = formatRupiah(summary.expense);
 *   - nodes.transactionCount.textContent = summary.count;
 *   - Perbarui juga atribut aria-label pada count, misalnya:
 *     `${summary.count} transaksi`.
 *
 * @param {{ balance: number, income: number, expense: number, count: number }} summary
 */
export const renderSummary = (summary) => {
  // TODO 1: implementasikan.
};

/* -------------------------------------------------------------------------- */
/* 2. Daftar transaksi                                                        */
/* -------------------------------------------------------------------------- */

/**
 * Merender ulang seluruh isi tabel.
 *
 * STRUKTUR SATU BARIS YANG DIHARAPKAN (kelas ini sudah punya style di CSS):
 *
 * <tr class="transaction-row" data-id="...">
 *   <td class="cell-date">07 Des 2026</td>
 *   <td>
 *     <div class="txn-main">
 *       <div class="txn-line">
 *         <strong class="txn-desc">Gaji proyek</strong>
 *         <span class="badge badge--income">Pemasukan</span>
 *       </div>
 *       <p class="txn-note">Catatan opsional</p>
 *     </div>
 *   </td>
 *   <td><span class="pill">Gaji</span></td>
 *   <td class="cell-method">Transfer Bank</td>
 *   <td class="is-numeric">
 *     <span class="amount amount--income">+ Rp2.500.000</span>
 *   </td>
 *   <td class="is-actions">
 *     <div class="row-actions">
 *       <button class="row-action row-action--edit" data-action="edit" data-id="...">Ubah</button>
 *       <button class="row-action row-action--danger" data-action="delete" data-id="...">Hapus</button>
 *     </div>
 *   </td>
 * </tr>
 *
 * ALUR TODO 2:
 *   1. Kosongkan tabel dengan `nodes.tableBody.replaceChildren();`
 *   2. Sembunyikan/tampilkan empty state:
 *        nodes.emptyState.hidden = transactions.length > 0;
 *   3. Perbarui jumlah transaksi di badge (id="transaction-count").
 *   4. Loop dengan forEach, lalu buat SEMUA elemen memakai document.createElement
 *      dan isi teksnya dengan textContent. Jangan pakai innerHTML untuk data user.
 *   5. Tambahkan class "is-editing" jika transaction.id === editingId.
 *   6. Simpan baris ke DocumentFragment, lalu append sekali ke tableBody.
 *   7. Isi tombol aksi dengan dataset agar app.js bisa memakai event delegation:
 *        editButton.dataset.action = "edit";
 *        editButton.dataset.id = transaction.id;
 *   8. Semua nominal: formatRupiah(transaction.amount).
 *      Tanda: pemasukan "+", pengeluaran "−" (minus tipografis) atau "-".
 *
 * @param {Array<object>} transactions
 * @param {{ editingId?: string | null }} [options]
 */
export const renderTransactions = (transactions, { editingId = null } = {}) => {
  // TODO 2: implementasikan.
};

/* -------------------------------------------------------------------------- */
/* 3. Error validasi form                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Menampilkan pesan error per field dan menandai input dengan aria-invalid.
 *
 * ALUR TODO 3:
 *   1. Panggil clearFieldErrors() lebih dulu.
 *   2. Loop `Object.entries(errors)`.
 *   3. Cari elemen pesan:
 *        document.querySelector(`[data-error-for="${field}"]`)
 *      lalu isi dengan textContent.
 *   4. Cari input:
 *        nodes.form.querySelector(`[name="${field}"]`)
 *      lalu setAttribute("aria-invalid", "true").
 *   5. Jika ada error, fokus ke input pertama yang invalid (opsional tapi baik).
 *
 * Catatan: input radio "type" memiliki beberapa elemen dengan name yang sama.
 * `querySelector` akan mengembalikan yang pertama; itu cukup untuk fokus.
 *
 * @param {Record<string, string>} errors contoh: { amount: "Nominal wajib diisi." }
 */
export const showFieldErrors = (errors) => {
  // TODO 3: implementasikan.
};

/**
 * Membersihkan semua pesan error dan atribut aria-invalid.
 *
 * TODO 4:
 *   - `document.querySelectorAll("[data-error-for]")` → kosongkan textContent.
 *   - `nodes.form.querySelectorAll('[aria-invalid="true"]')` → hapus atribut.
 *   - Sembunyikan juga nodes.formError (hidden = true, textContent = "").
 */
export const clearFieldErrors = () => {
  // TODO 4: implementasikan.
};

/* -------------------------------------------------------------------------- */
/* 4. Mode form (tambah vs edit)                                              */
/* -------------------------------------------------------------------------- */

/**
 * Mengatur form untuk mode tambah atau edit.
 *
 * TODO 5 — mode "edit" (transaction tidak null):
 *   - Set `nodes.form.dataset.mode = "edit";`
 *   - Isi setiap input memakai `nodes.form.elements.namedItem("description")`, dst.
 *   - Untuk radio type:
 *       nodes.form.querySelector(`input[name="type"][value="${transaction.type}"]`).checked = true;
 *   - Tampilkan editModeBadge, cancelButton, ubah formKicker/formTitle,
 *     dan label tombol menjadi "Simpan perubahan".
 *   - Scroll form ke area pandang: nodes.form.scrollIntoView({ behavior: "smooth" });
 *
 * TODO 5 — mode "create":
 *   - Set `nodes.form.dataset.mode = "create";`
 *   - nodes.form.reset();
 *   - Set tanggal hari ini: dateInput.value = getTodayISO();
 *   - Sembunyikan editModeBadge & cancelButton.
 *   - Kembalikan kicker/title/label tombol ke teks semula.
 *   - Panggil clearFieldErrors().
 *
 * Jangan mengubah state di sini — state diubah oleh app.js.
 *
 * @param {{ mode?: "create" | "edit", transaction?: object | null }} options
 */
export const setFormMode = ({ mode = "create", transaction = null } = {}) => {
  // TODO 5: implementasikan.
};

/* -------------------------------------------------------------------------- */
/* 5. Status loading & feedback (SUDAH DISEDIAKAN)                            */
/* -------------------------------------------------------------------------- */

/**
 * Mengunci form + menampilkan spinner pada tombol submit.
 * Label tombol saat idle mengikuti `data-mode` pada form:
 * - create → "Simpan transaksi"
 * - edit   → "Simpan perubahan"
 *
 * @param {boolean} isLoading
 * @param {string} [label]
 */
export const setFormLoading = (isLoading, label = "Menyimpan…") => {
  if (!nodes.submitButton || !nodes.submitLabel) return;

  if (isLoading) {
    nodes.submitLabel.textContent = label;
  } else {
    const mode = nodes.form?.dataset.mode === "edit" ? "edit" : "create";
    nodes.submitLabel.textContent = mode === "edit" ? "Simpan perubahan" : "Simpan transaksi";
  }

  nodes.submitButton.classList.toggle("is-loading", isLoading);
  nodes.submitButton.disabled = isLoading;
  if (nodes.cancelButton) nodes.cancelButton.disabled = isLoading;

  if (nodes.form) {
    Array.from(nodes.form.elements).forEach((element) => {
      if (element !== nodes.submitButton && element !== nodes.cancelButton) {
        element.disabled = isLoading;
      }
    });
  }
};

/**
 * Menampilkan/menyembunyikan overlay loading di area tabel.
 * @param {boolean} isLoading
 */
export const setTableLoading = (isLoading) => {
  if (nodes.tableLoading) nodes.tableLoading.hidden = !isLoading;
  if (nodes.tableShell) nodes.tableShell.setAttribute("aria-busy", String(isLoading));
};

const toastIcons = {
  success: "✓",
  error: "!",
  info: "i",
};

const toastTitles = {
  success: "Berhasil",
  error: "Terjadi kesalahan",
  info: "Informasi",
};

/**
 * Menampilkan notifikasi kecil di pojok kanan bawah.
 * Fungsi ini SUDAH DISEDIAKAN dan bisa langsung dipakai:
 *   showToast("Transaksi berhasil disimpan.", "success");
 *   showToast(error.message, "error", "Gagal menyimpan");
 *
 * Perhatikan: pesan dimasukkan lewat textContent, bukan innerHTML.
 *
 * @param {string} message
 * @param {"success" | "error" | "info"} [type]
 * @param {string} [title]
 * @param {number} [duration]
 */
export const showToast = (message, type = "success", title = "", duration = 3800) => {
  if (!nodes.toastRegion) return;

  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;
  toast.setAttribute("role", type === "error" ? "alert" : "status");

  const icon = document.createElement("span");
  icon.className = "toast__icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = toastIcons[type] ?? toastIcons.info;

  const body = document.createElement("div");
  body.className = "toast__body";

  const heading = document.createElement("p");
  heading.className = "toast__title";
  heading.textContent = title || toastTitles[type] || toastTitles.info;

  const text = document.createElement("p");
  text.className = "toast__message";
  text.textContent = message;

  const closeButton = document.createElement("button");
  closeButton.className = "toast__close";
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Tutup notifikasi");
  closeButton.textContent = "×";

  body.append(heading, text);
  toast.append(icon, body, closeButton);
  nodes.toastRegion.append(toast);

  let dismissTimer = window.setTimeout(() => removeToast(toast), duration);

  closeButton.addEventListener("click", () => {
    window.clearTimeout(dismissTimer);
    removeToast(toast);
  });
};

const removeToast = (toast) => {
  toast.classList.add("is-leaving");
  window.setTimeout(() => toast.remove(), 220);
};

/**
 * Mengumumkan perubahan penting ke screen reader.
 * @param {string} message
 */
export const announce = (message) => {
  if (!nodes.liveRegion) return;
  nodes.liveRegion.textContent = message;
};
