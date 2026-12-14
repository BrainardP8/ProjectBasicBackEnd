/*
  FILE: src/app.js
  PERAN: entry point + event handler. Menghubungkan form/filter/tabel ke state & render.
  ATURAN: jangan simpan data di sini; jangan buat elemen tabel di sini.

  YANG PERLU KAMU ISI (command line guide):

  1) Import modul
     - dari ./data/state.js: state, addTransaction, updateTransaction, deleteTransaction,
       findTransactionById, setEditingId, setFilter, resetFilters, getVisibleTransactions, getSummary
     - dari ./utils/helpers.js: getTodayISO, validateTransaction
     - dari ./utils/asyncSim.js: simulateSaveTransaction, simulateDeleteTransaction (simulateFetchTransactions opsional)
     - dari ./ui/render.js: renderSummary, renderTransactions, showFieldErrors, clearFieldErrors,
       setFormMode, setFormLoading, setTableLoading, showToast, announce

  2) Ambil elemen DOM
     - #transaction-form, #transaction-list, #form-error
     - #search-input, #filter-type, #filter-category, #sort-by
     - #reset-filters-button, #cancel-edit-button

  3) refreshUI()
     - renderSummary(getSummary())
     - renderTransactions(getVisibleTransactions(), { editingId: state.editingId })

  4) readFormPayload()
     - ambil nilai dari FormData/form.elements
     - trim string, ubah amount jadi Number()
     - ambil radio type yang checked
     - return { type, description, amount, category, date, method, note }

  5) handleSubmit(event)  (async)
     - event.preventDefault()
     - clear error, baca payload, validateTransaction(payload)
     - kalau ada error: showFieldErrors + showToast error + return
     - try:
       setFormLoading(true)
       await simulateSaveTransaction(payload)
       jika state.editingId ada -> updateTransaction(...)
       jika tidak -> addTransaction(...)
       setEditingId(null); setFormMode({mode:"create"}); refreshUI(); showToast sukses
     - catch(err): showToast(err.message, "error")
     - finally: setFormLoading(false)

  6) startEdit(id)
     - cari transaksi pakai findTransactionById
     - kalau tidak ada tampilkan toast error
     - setEditingId(id); setFormMode({mode:"edit", transaction}); announce(...)

  7) handleDelete(id) (async)
     - ambil transaksi untuk nama konfirmasi
     - if (!confirm(...)) return;
     - try:
       setTableLoading(true)
       await simulateDeleteTransaction(id)
       deleteTransaction(id)
       kalau yang dihapus sedang diedit: reset mode edit
       refreshUI(); showToast sukses
     - catch(err): showToast error
     - finally: setTableLoading(false)

  8) handleTableClick(event) (async) - event delegation
     - const button = event.target.closest("button[data-action]")
     - kalau tidak ada return
     - baca button.dataset.action dan button.dataset.id
     - action "edit" -> startEdit(id)
     - action "delete" -> await handleDelete(id)

  9) handleFilterChange()
     - baca nilai search/type/category/sort dari input
     - setFilter(...) untuk masing-masing
     - refreshUI()

  10) handleResetFilters()
      - resetFilters()
      - reset nilai input UI ke default
      - refreshUI()

  11) handleCancelEdit()
      - setEditingId(null); setFormMode({mode:"create"})

  12) init()
      - set default tanggal hari ini jika kosong
      - refreshUI()
      - pasang event listener:
        form submit -> handleSubmit
        tableBody click -> handleTableClick
        search input -> handleFilterChange
        filterType/filterCategory/sortBy change -> handleFilterChange
        resetFiltersButton click -> handleResetFilters
        cancelEditButton click -> handleCancelEdit
      - (opsional) hapus error field saat user mengetik
      - (opsional) load awal pakai simulateFetchTransactions + addTransaction

  13) Jalankan init()

  CEK:
  node --check src/app.js
  node --check src/data/state.js
  node --check src/ui/render.js
  node --check src/utils/helpers.js
  node --check src/utils/asyncSim.js
*/
