"use client";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { getTransactions, removeTransaction } from "../features/transactions/transactionSlice";
import FinanceCard from "./FinanceCard";

export default function TransactionList() {
  const { items, loading } = useSelector((state) => state.transactions);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getTransactions());
  }, [dispatch]);

  const filteredItems = items.filter(tx => {
    if (filter === "all") return true;
    return tx.type === filter;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === "date") {
      return new Date(b.date) - new Date(a.date);
    } else if (sortBy === "amount") {
      return Number(b.amount) - Number(a.amount);
    } else if (sortBy === "category") {
      return a.category.localeCompare(b.category);
    }
    return 0;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat transaksi...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-white/20 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-600">Filter:</span>
            <div className="flex rounded-xl border border-gray-200 overflow-hidden">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  filter === "all"
                    ? "bg-purple-500 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                Semua
              </button>
              <button
                onClick={() => setFilter("income")}
                className={`px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  filter === "income"
                    ? "bg-green-500 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                Pemasukan
              </button>
              <button
                onClick={() => setFilter("expense")}
                className={`px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  filter === "expense"
                    ? "bg-red-500 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                Pengeluaran
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-600">Urutkan:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-200 text-sm font-medium bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="date">Tanggal</option>
              <option value="amount">Jumlah</option>
              <option value="category">Kategori</option>
            </select>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-gray-800">
                {filteredItems.length}
              </div>
              <div className="text-sm text-gray-600">
                {filter === "all" ? "Total" : filter === "income" ? "Pemasukan" : "Pengeluaran"} Transaksi
              </div>
            </div>
            <div>
              <div className="text-lg font-bold text-green-600">
                Rp {filteredItems
                  .filter(tx => tx.type === "income")
                  .reduce((sum, tx) => sum + Number(tx.amount), 0)
                  .toLocaleString('id-ID')}
              </div>
              <div className="text-sm text-gray-600">Total Pemasukan</div>
            </div>
            <div>
              <div className="text-lg font-bold text-red-600">
                Rp {filteredItems
                  .filter(tx => tx.type === "expense")
                  .reduce((sum, tx) => sum + Number(tx.amount), 0)
                  .toLocaleString('id-ID')}
              </div>
              <div className="text-sm text-gray-600">Total Pengeluaran</div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {sortedItems.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="text-6xl mb-4">📝</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Belum ada transaksi
              </h3>
              <p className="text-gray-600 mb-4">
                {filter === "all" 
                  ? "Mulai tambahkan transaksi pertamamu!" 
                  : `Tidak ada transaksi ${filter === "income" ? "pemasukan" : "pengeluaran"} ditemukan.`}
              </p>
              {filter !== "all" && (
                <button
                  onClick={() => setFilter("all")}
                  className="px-4 py-2 bg-purple-500 text-white rounded-xl hover:bg-purple-600 transition-colors duration-200"
                >
                  Tampilkan Semua Transaksi
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="grid gap-4">
            {sortedItems.map((tx, index) => (
              <div
                key={tx.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <FinanceCard 
                  tx={tx} 
                  onDelete={() => {
                    if (window.confirm("Yakin ingin menghapus transaksi ini?")) {
                      dispatch(removeTransaction(tx.id));
                    }
                  }} 
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {sortedItems.length > 10 && (
        <div className="text-center py-4">
          <p className="text-sm text-gray-500">
            Menampilkan {sortedItems.length} transaksi
          </p>
        </div>
      )}
    </div>
  );
}