/*
  FILE: src/utils/asyncSim.js
  PERAN: simulasi proses async (anggap seperti request ke REST API).
  ATURAN: tidak ada DOM. Pakai Promise + setTimeout + async/await.

  YANG PERLU KAMU ISI (command line guide):

  1) simulateDelay(ms = 700)
     - return Promise yang resolve setelah setTimeout(ms)
     - contoh:
       export const simulateDelay = (ms = 700) => new Promise((resolve) => setTimeout(resolve, ms));

  2) simulateSaveTransaction(payload)
     - async function
     - await simulateDelay(800)
     - validasi sederhana sisi "server":
       kalau payload tidak valid / amount <= 0 -> throw new Error("Data transaksi tidak valid.")
     - return { ...payload } (nanti diganti response.json() saat pakai fetch)

  3) simulateDeleteTransaction(id)
     - async function
     - await simulateDelay(500)
     - kalau id kosong -> throw new Error("ID transaksi tidak ditemukan.")
     - return true

  4) simulateFetchTransactions(initialData = []) (opsional tapi bagus)
     - async function
     - await simulateDelay(900)
     - return [...initialData]
     - nanti jadi: const res = await fetch("/api/transactions"); return res.json();

  CONTOH POLA TRY/CATCH (dipakai di app.js nanti, bukan di sini):
  try { await simulateSaveTransaction(payload) } catch (err) { tampilkan err.message } finally { matikan loading }

  CEK:
  node --check src/utils/asyncSim.js
*/
