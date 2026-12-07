# Duitku — Sistem Pencatatan Uang

Prototype aplikasi web satu halaman untuk mencatat **pemasukan** dan **pengeluaran**.
Dibuat dengan HTML, CSS, dan Vanilla JavaScript (ES Modules) tanpa framework.

Project ini sengaja disiapkan sebagai **kerangka latihan backend**:

- HTML dan CSS sudah lengkap dan responsif.
- File JavaScript sudah punya struktur, kontrak fungsi, dan komentar `TODO`.
- Tugasmu: mengisi logika data, validasi, DOM rendering, dan alur async/await.

> Tema: buku kas pribadi / pencatatan uang harian.
> Nama aplikasi: **Duitku**.
>
> Saat pertama dijalankan, halaman akan tampil dalam keadaan kosong (empty state)
> karena hampir semua logika JavaScript sengaja masih berupa `TODO` untuk kamu isi.

---

## 1. Cara menjalankan

### Opsi A — Live Server (paling mudah)

1. Buka folder project ini di VS Code.
2. Install extension **Live Server**.
3. Klik kanan `index.html` → **Open with Live Server**.
4. Buka alamat yang muncul, biasanya `http://127.0.0.1:5500`.

### Opsi B — `npx serve`

Jalankan dari terminal di root project:

```powershell
npx serve . -l 5500
```

Lalu buka `http://localhost:5500`.

### Opsi C — lewat npm

```powershell
npm install
npm run dev
```

Lalu buka `http://localhost:5500`.

> Penting: jangan membuka `index.html` langsung dengan double-click (`file://`).
> Browser akan memblokir `import` ES Modules karena alasan keamanan (CORS).
> Aplikasi harus dijalankan lewat local static server.

---

## 2. Struktur folder

```text
TPM_BE_MiniProject1_[NAMA]_[KELAS]/
├── index.html
├── css/
│   └── style.css
├── src/
│   ├── data/
│   │   └── state.js
│   ├── utils/
│   │   ├── helpers.js
│   │   └── asyncSim.js
│   ├── ui/
│   │   └── render.js
│   └── app.js
├── .gitignore
├── package.json
└── README.md
```

Sebelum dikumpulkan, ganti nama folder menjadi format yang diminta, misalnya:

```text
TPM_BE_MiniProject1_Budi_IF-3A
```

---

## 3. Pembagian peran file

| File | Peran | Boleh menyentuh DOM? |
| --- | --- | --- |
| `src/data/state.js` | Menyimpan array transaksi, CRUD, filter, ringkasan | Tidak |
| `src/utils/helpers.js` | Fungsi murni: id, format rupiah/tanggal, validasi | Tidak |
| `src/utils/asyncSim.js` | Simulasi request ke server (delay, Promise) | Tidak |
| `src/ui/render.js` | Menulis state ke DOM dan menampilkan feedback | Ya |
| `src/app.js` | Menghubungkan event form/tombol dengan state & render | Ya |

Alur data:

```text
User input
   ↓
app.js (event handler)
   ↓
helpers.js (validasi & format)
   ↓
asyncSim.js (simulasi delay)
   ↓
state.js (tambah / ubah / hapus)
   ↓
render.js (render ulang tampilan)
   ↓
Toast / tabel / ringkasan terbarui
```

---

## 4. Panduan mengisi JavaScript

Disarankan mengerjakan dengan urutan:
**helpers.js → state.js → asyncSim.js → render.js → app.js**.

### 4.1 `src/utils/helpers.js`

| Fungsi | Yang harus diisi | Petunjuk |
| --- | --- | --- |
| `createId()` | Membuat id unik | `crypto.randomUUID()` |
| `formatRupiah(value)` | Format angka ke rupiah | `Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })` |
| `formatDate(isoDate)` | Format `2026-12-07` | `Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric" })` |
| `validateTransaction(payload)` | Validasi form | Return `{}` jika valid, atau objek error per field |

Aturan validasi yang disarankan:

| Field | Aturan |
| --- | --- |
| `type` | Wajib `income` atau `expense` |
| `description` | Wajib, minimal 3 karakter, maksimal 60 |
| `amount` | Wajib, angka, bilangan bulat, lebih dari 0 |
| `category` | Wajib dipilih |
| `date` | Wajib, tanggal valid |
| `note` | Opsional, maksimal 140 karakter |

Bentuk hasil validasi:

```js
{
  description: "Keterangan minimal 3 karakter.",
  amount: "Nominal harus lebih dari 0.",
}
```

Kunci error harus sama dengan atribut `name` input agar `showFieldErrors()` mudah memetakannya.

---

### 4.2 `src/data/state.js`

File ini adalah "database" sementara. Isi semua fungsi yang bertanda `TODO`.

#### `addTransaction(payload)`

```js
const transaction = {
  ...payload,
  id: createId(),
  createdAt: new Date().toISOString(),
};
state.transactions.push(transaction);
return transaction;
```

#### `updateTransaction(id, payload)`

Gunakan `findIndex`, lalu gabungkan data lama dengan payload baru memakai spread.
Pastikan `id` tidak ikut berubah.

#### `deleteTransaction(id)`

Gunakan `filter((item) => item.id !== id)`.
Return `true` jika panjang array berubah.

#### `findTransactionById(id)`

Gunakan `find((item) => item.id === id)`.

#### `setFilter(key, value)` dan `resetFilters()`

```js
state.filters = { ...state.filters, [key]: value };
```

Simpan `keyword` dalam huruf kecil saat memfilter agar pencarian tidak case-sensitive.

#### `getVisibleTransactions()`

Alur:

1. Ambil filter dengan destructuring.
2. Salin array: `let result = [...state.transactions]`.
3. Filter `keyword` pada `description` **dan** `note`.
4. Filter `type` jika bukan `"all"`.
5. Filter `category` jika bukan `"all"`.
6. Urutkan salinan array sesuai `sort`:
   - `newest`, `oldest`, `highest`, `lowest`.
7. Return hasil.

Jangan melakukan `sort()` langsung pada `state.transactions`, karena itu mengubah urutan data asli.

#### `getSummary()`

Gunakan `reduce` untuk menghitung total pemasukan dan pengeluaran.

```js
return {
  balance: income - expense,
  income,
  expense,
  count: state.transactions.length,
};
```

Yang dilatih di file ini: **arrow function, destructuring, spread, push, filter, find, findIndex, forEach, map, reduce, dan template literal.**

---

### 4.3 `src/utils/asyncSim.js`

Fungsi `simulateDelay()` sudah disediakan. Kamu hanya perlu mengisi:

- `simulateSaveTransaction(payload)`
- `simulateDeleteTransaction(id)`
- `simulateFetchTransactions(initialData)` (opsional)

Contoh pola:

```js
export const simulateSaveTransaction = async (payload) => {
  await simulateDelay(800);

  if (!payload || !Number.isFinite(payload.amount) || payload.amount <= 0) {
    throw new Error("Data transaksi tidak valid.");
  }

  return { ...payload };
};
```

Tujuannya agar kamu terbiasa dengan:

- `async/await`
- `Promise` + `setTimeout`
- state loading dan tombol disabled
- `try...catch`

Di Week 2, fungsi-fungsi ini bisa diganti menjadi `fetch()` ke REST API tanpa mengubah alur UI.

---

### 4.4 `src/ui/render.js`

#### `renderSummary(summary)`

Isi `textContent` pada:

- `#summary-balance`
- `#summary-income`
- `#summary-expense`
- `#transaction-count`

Gunakan `formatRupiah()`.

#### `renderTransactions(transactions, { editingId })`

Ini bagian DOM paling penting. Alurnya:

1. Kosongkan tabel: `tableBody.replaceChildren()`.
2. Tampilkan empty state jika data kosong.
3. Loop data dengan `forEach`.
4. Buat elemen dengan `document.createElement()`.
5. Isi teks dengan `textContent`.
6. Simpan baris ke `DocumentFragment`, lalu append sekali.
7. Pasang `data-action` dan `data-id` pada tombol Ubah/Hapus.
8. Tambahkan class `is-editing` pada baris yang sedang diedit.

Struktur baris yang sudah didukung CSS ada di komentar dalam file `render.js`.

**Jangan** memakai:

```js
tbody.innerHTML = `<td>${transaction.description}</td>`;
```

Karena input user bisa berisi HTML/script. Gunakan `textContent` agar aman dari DOM-based XSS.

#### `showFieldErrors(errors)`

- Panggil `clearFieldErrors()` dulu.
- Loop `Object.entries(errors)`.
- Isi `[data-error-for="namaField"]` dengan pesan.
- Set `aria-invalid="true"` pada input terkait.

#### `clearFieldErrors()`

Kosongkan semua pesan error dan hapus atribut `aria-invalid`.

#### `setFormMode({ mode, transaction })`

- Mode `edit`: isi form dengan data transaksi, tampilkan badge "Mode edit" dan tombol Batal, ubah label tombol menjadi "Simpan perubahan".
- Mode `create`: reset form, isi tanggal hari ini, sembunyikan badge/tombol Batal, kembalikan label tombol.

Beberapa fungsi UI sudah disediakan dan boleh langsung dipakai:

- `setFormLoading()`
- `setTableLoading()`
- `showToast()`
- `announce()`

---

### 4.5 `src/app.js`

#### `readFormPayload()`

Ambil nilai form, lalu normalisasi:

```js
const data = Object.fromEntries(new FormData(form));

return {
  ...data,
  description: data.description.trim(),
  category: data.category.trim(),
  note: data.note.trim(),
  amount: Number(data.amount),
};
```

Ambil radio yang dipilih:

```js
form.querySelector('input[name="type"]:checked')?.value
```

#### `handleSubmit()`

Alur yang harus dilengkapi:

```text
event.preventDefault()
→ clearFieldErrors()
→ readFormPayload()
→ validateTransaction()
→ jika error: showFieldErrors() + stop
→ setFormLoading(true)
→ await simulateSaveTransaction(payload)
→ addTransaction(payload) ATAU updateTransaction(state.editingId, payload)
→ setEditingId(null)
→ setFormMode({ mode: "create" })
→ refreshUI()
→ showToast(...)
→ catch: showToast(error.message, "error")
→ finally: setFormLoading(false)
```

#### `startEdit(id)`

```js
const transaction = findTransactionById(id);
if (!transaction) return;

setEditingId(id);
setFormMode({ mode: "edit", transaction });
```

#### `handleDelete(id)`

Sudah disediakan konfirmasi dan `try...catch`. Lengkapi bagian setelah simulasi:

```js
deleteTransaction(id);
if (state.editingId === id) {
  setEditingId(null);
  setFormMode({ mode: "create" });
}
refreshUI();
showToast("Transaksi dihapus.", "success");
```

#### Opsional: load data awal

Di `init()`, kamu bisa memakai:

```js
const initialData = await simulateFetchTransactions([]);
initialData.forEach((item) => addTransaction(item));
refreshUI();
```

---

## 5. Checklist fitur (untuk penilaian)

### HTML & CSS

- [x] Satu halaman, tema pencatatan uang yang konsisten.
- [x] Form dengan input teks, angka, tanggal, select, radio, dan textarea.
- [x] Label, pesan error, dan hint untuk input.
- [x] Tabel data, filter, empty state, loading state, dan toast.
- [x] Responsif untuk desktop, tablet, dan mobile.
- [x] Fokus keyboard terlihat dan atribut ARIA dasar.

### JavaScript

- [ ] Tambah transaksi.
- [ ] Edit transaksi.
- [ ] Hapus transaksi dengan konfirmasi.
- [ ] Validasi form dan pesan error per field.
- [ ] Ringkasan saldo, pemasukan, pengeluaran, dan jumlah transaksi.
- [ ] Filter keyword, jenis, kategori, dan sorting.
- [ ] Simulasi async/await dengan loading state.
- [ ] `try...catch` untuk menangani error.
- [ ] Pemisahan jelas: data (`state.js`) vs tampilan (`render.js`).
- [ ] Menggunakan `createElement` + `textContent`, bukan `innerHTML` untuk data user.
- [ ] Menggunakan arrow function, template literal, destructuring, spread.
- [ ] Menggunakan array methods: `push`, `map`, `filter`, `find`, `findIndex`, `forEach`, `reduce`.

---

## 6. Skenario uji manual

1. **Tambah pemasukan** Rp1.000.000 kategori Gaji → saldo dan total pemasukan berubah.
2. **Tambah pengeluaran** Rp250.000 kategori Makanan → saldo berkurang.
3. **Submit form kosong** → muncul error di field wajib, data tidak masuk.
4. **Nominal 0 atau negatif** → tampil error nominal.
5. **Klik Ubah** → form terisi, badge mode edit muncul, tabel menandai baris.
6. **Simpan perubahan** → data berubah, bukan menambah baris baru.
7. **Klik Hapus** → konfirmasi muncul, data hilang, ringkasan berubah.
8. **Cari keyword** → tabel terfilter tanpa mengubah data asli.
9. **Filter jenis/kategori + sorting** → kombinasi filter bekerja.
10. **Reset filter** → semua filter kembali normal.
11. **Uji XSS**: isi keterangan `<img src=x onerror=alert(1)>` → harus tampil sebagai teks, bukan menjalankan script.
12. **Reload halaman** → data hilang. Ini normal karena in-memory.

---

## 7. Catatan async/await

Urutan ideal saat menyimpan:

```text
form submit
→ validasi (sinkron)
→ setFormLoading(true)
→ await simulateSaveTransaction()
→ ubah state
→ render ulang
→ toast sukses
→ catch error
→ finally setFormLoading(false)
```

`finally` penting agar form tidak terkunci selamanya ketika terjadi error.

---

## 8. Menuju Week 2 — REST API

| Sekarang (in-memory) | Nanti (REST API) |
| --- | --- |
| `addTransaction(payload)` | `POST /api/transactions` |
| `updateTransaction(id, payload)` | `PUT /api/transactions/:id` |
| `deleteTransaction(id)` | `DELETE /api/transactions/:id` |
| `getVisibleTransactions()` | `GET /api/transactions?search=&type=&category=&sort=` |
| `getSummary()` | `GET /api/transactions/summary` |
| `simulateSaveTransaction()` | `fetch(...)` + `await response.json()` |

Karena logika data sudah dipisahkan dari DOM, nanti kamu hanya perlu mengganti sumber datanya.

---

## 9. Git

Contoh perintah menyimpan progress:

```powershell
git status
git add .
git commit -m "feat: kerangka UI dan starter modul Duitku"
git push
```

Buat commit kecil setiap menyelesaikan satu bagian, misalnya:

```text
feat: implementasi validasi form
feat: implementasi CRUD state
feat: render tabel dan ringkasan
feat: simulasi async simpan dan hapus
```

---

## 10. Kredit & lisensi

Project latihan internal PT Kreativa Inovasi.
Bebas digunakan untuk pembelajaran.
