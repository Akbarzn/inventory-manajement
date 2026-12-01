import { defineStore } from "pinia";
import apiClient from "@/plugins/axios";

// Backend (Prisma) memakai id/userId/itemId/quantityBorrowed/borrowedAt/
// returnedAt/status (PENDING | BORROWED | RETURNED) + relasi item.name dan
// user.username. UI memakai kode/namaKaryawan/namaBarang/jumlahPinjam/
// tanggalPinjam/tanggalKembali/status.
const toUiTransaction = (apiTx) => ({
  id: apiTx.id,
  kode: "TRX" + String(apiTx.id).padStart(3, "0"),
  namaKaryawan: apiTx.user?.username || ("User #" + apiTx.userId),
  namaBarang: apiTx.item?.name || ("Barang #" + apiTx.itemId),
  jumlahPinjam: apiTx.quantityBorrowed,
  tanggalPinjam: apiTx.borrowedAt ? apiTx.borrowedAt.slice(0, 10) : "-",
  tanggalKembali: apiTx.returnedAt ? apiTx.returnedAt.slice(0, 10) : "-",
  status: apiTx.status,
});

export const useTransactionStore = defineStore("transactionStore", {
  state: () => ({
    // Semua transaksi (admin).
    transactions: [],
    // Transaksi milik user yang login.
    myTransactions: [],
  }),

  actions: {
    async fetchTransactions() {
      try {
        const response = await apiClient.get("/transactions");
        this.transactions = response.data.map(toUiTransaction);
      } catch (error) {
        console.error("Failed to fetch transactions:", error);
      }
    },

    async fetchMyTransactions() {
      try {
        const response = await apiClient.get("/transactions/user");
        this.myTransactions = response.data.map(toUiTransaction);
      } catch (error) {
        console.error("Failed to fetch my transactions:", error);
      }
    },

    // User meminjam barang (status awal PENDING, menunggu verifikasi admin).
    async borrowItem(itemId, quantityBorrowed) {
      try {
        await apiClient.post("/transactions/borrow", {
          itemId,
          quantityBorrowed,
        });
        await this.fetchMyTransactions();
      } catch (error) {
        console.error("Failed to borrow item:", error);
        throw new Error(error.response?.data?.message || error.message);
      }
    },

    // Admin menyetujui peminjaman (PENDING -> BORROWED, stok berkurang).
    async verifyTransaction(id) {
      try {
        await apiClient.patch(`/transactions/verify/${id}`, {
          status: "BORROWED",
        });
        await this.fetchTransactions();
      } catch (error) {
        console.error("Failed to verify transaction:", error);
        throw new Error(error.response?.data?.message || error.message);
      }
    },

    // User mengembalikan barang (BORROWED -> RETURNED, stok kembali).
    async returnItem(id) {
      try {
        await apiClient.post(`/transactions/return/${id}`);
        await this.fetchMyTransactions();
      } catch (error) {
        console.error("Failed to return item:", error);
        throw new Error(error.response?.data?.message || error.message);
      }
    },
  },
});
