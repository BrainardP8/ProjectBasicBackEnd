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

export const deleteTransaction = (payload) => {
  const arr1 = state.transactions.filter;
};
