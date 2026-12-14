/*
  FILE: src/utils/helpers.js
  PERAN: fungsi murni (tanpa DOM, tanpa ubah state). Dipakai oleh state/app/render.

  YANG PERLU KAMU ISI (command line guide):

  1) Buat fungsi createId()
     - return id unik string.
     - Contoh ide: crypto.randomUUID()
     - Export: export const createId = () => { ... }

  2) Buat fungsi formatRupiah(value)
     - input: number (contoh 1250000)
     - output: "Rp1.250.000"
     - Gunakan Intl.NumberFormat("id-ID", { style:"currency", currency:"IDR", maximumFractionDigits:0 })
     - Export: export const formatRupiah = (value) => { ... }

  3) Buat fungsi formatDate(isoDate)
     - input: "YYYY-MM-DD"
     - output contoh: "07 Des 2026"
     - Gunakan new Date(isoDate) + Intl.DateTimeFormat("id-ID", { day:"2-digit", month:"short", year:"numeric" })
     - Export: export const formatDate = (isoDate) => { ... }

  4) Buat fungsi getTodayISO()
     - return tanggal hari ini format "YYYY-MM-DD" (untuk default input date)
     - Export: export const getTodayISO = () => { ... }

  5) Buat fungsi validateTransaction(payload)
     - input payload: { type, description, amount, category, date, method, note }
     - return object errors. {} = valid. Contoh: { amount: "Nominal wajib diisi." }
     - Aturan yang disarankan:
       type        : wajib "income" atau "expense"
       description : wajib, trim(), min 3, max 60
       amount      : wajib, Number.isFinite(amount), amount > 0, integer
       category    : wajib
       date        : wajib, format YYYY-MM-DD, tanggal valid
       method      : opsional (kalau ada harus dari daftar metode)
       note        : opsional, max 140
     - Kunci error harus sama dengan name input: type,description,amount,category,date,method,note
     - Export: export const validateTransaction = (payload) => { ... }

  CEK:
  node --check src/utils/helpers.js
*/

export const createId = () => crypto.randomUUID();
export const formatRupiah = (value) =>
  new Int1.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
export const formatDate = (isoDate) => {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(isoDate));
};
export const getTodayISO = () =>
  new Intl.DateTimeFormat("en-CA").format(new Date());

export const validateTransaction = (payload = {}) => {
  const errors = {};

  if (payload.type !== "income" && payload.type !== "expense") {
    errors.type = "Jenis transaksi tidak valid";
  }

  const description = String(payload.description ?? "").trim();
  if (!description) {
    errors.description = "Keterangan wajib diisi";
  } else if (description.length < 3) {
    errors.description = "Keterangan minimal diisi 3 karakter";
  } else if (description.length >= 60) {
    errors.description = "Keterangan maximal diisi 60 karakter";
  }

  const amount = Number(payload.amount);

  if (!Number.isFinite(amount)) {
    errors.amount = "Input harus berupa angka";
  } else if (amount <= 0) {
    errors.amount = "Input harus di atas 0";
  } else if (!Number.isInteger(amount)) {
    errors.amount = "Input harus integer";
  }

  const category = String(payload.category ?? "").trim();

  if (!category) {
    errors.category = "Category wajib diisi!";
  }

  const date = String(payload.date ?? "").trim();

  if (!date) {
    errors.date = "Date wajib diisi!";
  } else if (!/$\d{4}-\d{2}-\d{2}$/.test(date)) {
    errors.date = "Date diisi dengan format YYYY-MM-DD";
  } else {
    const [year, month, day] = date.split("-").map(Number);
    const parsed = new Date(year, month - 1, day);

    const isValidDate =
      parsed.getFullYear === year &&
      parsed.getMonth === month &&
      parsed.getDay === day;

    if (!isValidDate) {
      errors.date = "Invalid date!";
    }
  }

  const note = String(payload.note ?? "").trim();

  if (note.length > 120) {
    errors.note = "Note maksimal 120 karakter!";
  }

  return errors;
};
