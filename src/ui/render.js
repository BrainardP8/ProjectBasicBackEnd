/*
  FILE: src/ui/render.js
  PERAN: semua yang menyentuh DOM (baca state -> tampilkan ke layar).
  ATURAN PENTING: JANGAN pakai innerHTML untuk data dari user. Pakai createElement + textContent.

  YANG PERLU KAMU ISI (command line guide):

  1) Import
     - import { formatRupiah, formatDate, getTodayISO } from "../utils/helpers.js";
     - import { TRANSACTION_TYPES } from "../data/state.js";

  2) Siapkan referensi node DOM (querySelector)
     - #summary-balance, #summary-income, #summary-expense, #transaction-count
     - #transaction-list, #empty-state, #table-loading, .table-shell, #live-region
     - #transaction-form, #form-title, #form-kicker, #form-error, #edit-mode-badge
     - #submit-button, #submit-label, #cancel-edit-button, #toast-region

  3) renderSummary(summary)
     - isi textContent saldo/pemasukan/pengeluaran pakai formatRupiah
     - isi count dan aria-label count

  4) renderTransactions(transactions, { editingId = null } = {})
     - kosongkan tbody: tableBody.replaceChildren()
     - tampilkan/sembunyikan empty state
     - loop transactions (forEach)
     - buat elemen pakai document.createElement():
       tr.transaction-row (data-id), td.cell-date, .txn-main/.txn-line/.txn-desc,
       .badge.badge--income|expense, .txn-note (kalau ada), .pill kategori,
       .cell-method, .amount.amount--income|expense, tombol .row-action edit/delete
     - isi teks pakai textContent (AMAN dari XSS)
     - tombol aksi wajib punya:
       button.dataset.action = "edit" / "delete"
       button.dataset.id = transaction.id
     - tambahkan class "is-editing" bila id == editingId
     - append ke DocumentFragment lalu append sekali ke tbody

  5) showFieldErrors(errors)
     - clearFieldErrors() dulu
     - loop Object.entries(errors)
     - isi [data-error-for="field"] dengan textContent
     - set aria-invalid="true" pada input [name="field"]

  6) clearFieldErrors()
     - kosongkan semua [data-error-for]
     - hapus aria-invalid dari input/form control
     - sembunyikan #form-error

  7) setFormMode({ mode="create", transaction=null } = {})
     - mode "edit":
       form.dataset.mode = "edit"
       isi semua input dari transaction
       tampilkan badge mode edit + tombol batal
       ubah judul/kicker/label submit jadi "Simpan perubahan"
       scroll ke form
     - mode "create":
       form.dataset.mode = "create"
       form.reset()
       isi tanggal hari ini (getTodayISO)
       sembunyikan badge/batal, kembalikan label "Simpan transaksi"
       clearFieldErrors()

  8) setFormLoading(isLoading, label="Menyimpan…")
     - disable/enable form controls saat loading
     - toggle class is-loading pada submit button
     - saat tidak loading, label ikut mode form (create/edit)

  9) setTableLoading(isLoading)
     - toggle hidden overlay #table-loading
     - set aria-busy pada .table-shell

  10) showToast(message, type="success", title="", duration=3800)
      - buat toast pakai createElement + textContent (bukan innerHTML)
      - type: success/error/info
      - tombol tutup + auto dismiss

  11) announce(message)
      - isi #live-region (aria-live polite) untuk screen reader

  CEK:
  node --check src/ui/render.js
*/
