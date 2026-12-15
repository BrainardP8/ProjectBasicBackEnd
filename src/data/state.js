/*
  FILE: src/data/state.js
  PERAN: "database" sementara in-memory + CRUD + filter + ringkasan.
  ATURAN: jangan sentuh DOM di file ini.

  YANG PERLU KAMU ISI (command line guide):

  1) Import helper yang dibutuhkan
     - import { createId } from "../utils/helpers.js";

  2) Export konstanta pilihan (samakan dengan option di index.html)
     - CATEGORIES = ["Gaji","Bonus","Penjualan","Investasi","Makanan","Transportasi","Tagihan","Belanja","Hiburan","Kesehatan","Lainnya"]
     - PAYMENT_METHODS = ["Tunai","Transfer Bank","E-Wallet","QRIS","Lainnya"]
     - TRANSACTION_TYPES = { income: "Pemasukan", expense: "Pengeluaran" }

  3) Export state (single source of truth)
     - state = {
         transactions: [],
         filters: { keyword:"", type:"all", category:"all", sort:"newest" },
         editingId: null,
         isLoading: false
       }

  4) addTransaction(payload)
     - buat object baru: { ...payload, id: createId(), createdAt: new Date().toISOString() }
     - push ke state.transactions
     - return transaction baru

  5) updateTransaction(id, payload)
     - cari index dengan findIndex
     - kalau tidak ada return null
     - gabungkan data lama + payload baru (id tetap)
     - simpan ke state.transactions[index], return hasil

  6) deleteTransaction(id)
     - buat array baru pakai filter(item => item.id !== id)
     - update state.transactions
     - return true/false apakah ada yang terhapus

  7) findTransactionById(id)
     - return hasil find

  8) setEditingId(id) / setFilter(key,value) / resetFilters()
     - setEditingId: ubah state.editingId
     - setFilter: pakai spread { ...state.filters, [key]: value }
     - resetFilters: kembalikan keyword/type/category/sort ke default

  9) getVisibleTransactions()
     - ambil {keyword,type,category,sort} dari state.filters (destructuring)
     - salin array: let result = [...state.transactions]
     - filter keyword ke description/note (toLowerCase)
     - filter type jika bukan "all"
     - filter category jika bukan "all"
     - sort salinan array:
       newest/oldest pakai date/createdAt, highest/lowest pakai amount
     - return result
     - JANGAN sort/mutasi state.transactions asli

  10) getSummary()
      - hitung dari SELURUH state.transactions (bukan hasil filter)
      - pakai reduce untuk total income dan expense
      - pastikan amount jadi Number()
      - return { balance: income-expense, income, expense, count: state.transactions.length }

  CEK:
  node --check src/data/state.js
*/

import { createId } from "../utils/helpers.js";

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

export const PAYMENT_METHODS = [
  "Tunai",
  "Transfer Bank",
  "E-Wallet",
  "QRIS",
  "Lainnya",
];

export const TRANSACTION_TYPES = {
  income: "Pemasukan",
  expense: "Pengeluaran",
};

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

export const addTransaction = (payload) => {
  const transaction = {
    ...payload,
    id: createId(),
    createdAt: new Date().toISOString,
  };
  state.transactions.push(transaction);
  return transaction;
};

export const updateTransaction = (payload, id) => {
  const index = state.transactions.findIndex(
    (transaction) => transaction.id === id,
  );

  if (!index) return null;
  const updatedTransaction = {
    ...state.transactions[index],
    ...payload,
    id: state.transactions[index].id,
    createdAt: state.transactions[index].createdAt,
  };
  state.transactions[index] = updatedTransaction;
  return updatedTransaction;
};

export const deleteTransaction = (id) => {
  const arr1 = state.transactions.filter(
    (transaction) => transaction.id !== id,
  );
  const isDeleted = arr1.length !== state.transactions.length;
  state.transactions = arr1;
  return isDeleted;
};

export const findTransactionById = (id) => {
  return state.transactions.find((transaction) => transaction.id == id);
};

export const setEditingId = (id) => {
  state.editingId = id;
};

export const setFilter = (key, value) => {
  state.filters = {
    ...state.filters,
    [key]: value,
  };
};

export const resetFilters = () => {
  state.filters = {
    keyword: "",
    type: "all",
    category: "all",
    sort: "newest",
  };
};

export const getVisibleTransactions = () => {
  const { keyword, type, category, sort } = state.filters;
  const normalizedKeyword = keyword.trim().toLowerCase();
  let result = [...state.transactions];

  if (normalizedKeyword) {
    result = result.filter((transaction) => {
      const description = String(transaction.description ?? "").toLowerCase();
      const note = String(transaction.note ?? "").toLowerCase();

      return (
        description.includes(normalizedKeyword) ||
        note.includes(normalizedKeyword)
      );
    });
  }

  if (type !== "all") {
    result = result.filter((transaction) => transaction.type === type);
  }

  if (category !== "all") {
    result = result.category(
      (transaction) => transaction.category === category,
    );
  }

  result.sort((a, b) => {
    if (sort === "oldest") {
      const byDate = String(a.Date).localeCompare(String(b.Date));
      if (byDate !== 0) return byDate;
      return String(a.createdAt).localeCompare(String(b.createdAt));
    } else if (sort === "highest") {
      return Number(b.amount) - Number(a.amount);
    } else if (sort === "lowest") {
      return Number(a.amount) - Number(b.amount);
    }
    const byDate = String(b.Date).localeCompare(String(a.Date));
    if (byDate !== 0) return byDate;
    return String(b.createdAt).localeCompare(String(a.createdAt));
  });
  return result;
};

export const getSummary = () => {
  const totals = state.transactions.reduce(
    (acc, transaction) => {
      const amount = Number(transaction.amount) || 0;

      if (transaction.type === "income") acc.income += amount;
      else if (transaction.type === "expense") acc.expense += amount;
      return acc;
    },
    { income: 0, expense: 0 },
  );

  return {
    balance: totals.income - totals.expense,
    income: totals.income,
    expense: totals.expense,
    count: state.transactions.length,
  };
};
