"use client";
import Navbar from "../components/Navbar";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import { useEffect, useState } from "react";
import { auth } from "../app/firebase/config";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { getTransactions } from "../features/transactions/transactionSlice";

export default function TransactionsPage() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.transactions);

  useEffect(() => {
    const unsub = auth.onAuthStateChanged((u) => {
      if (!u) router.push("/login");
      else setUser(u);
    });
    return () => unsub();
  }, [router]);

  useEffect(() => {
    dispatch(getTransactions());
  }, [dispatch]);

  if (!user) return null;

  // Ambil bulan dan tahun saat ini
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  // Filter transaksi bulan ini
  const thisMonthItems = items.filter(tx => {
    const txDate = new Date(tx.date);
    return txDate.getMonth() === currentMonth && txDate.getFullYear() === currentYear;
  });

  const jumlahTransaksiBulanIni = thisMonthItems.length;

  // Pemasukan & pengeluaran bulan ini
  const pemasukanBulanIni = thisMonthItems
    .filter(tx => tx.type === "income")
    .reduce((sum, tx) => sum + Number(tx.amount), 0);

  const pengeluaranBulanIni = thisMonthItems
    .filter(tx => tx.type === "expense")
    .reduce((sum, tx) => sum + Number(tx.amount), 0);

  // Rata-rata pemasukan & pengeluaran bulan ini
  const avgPemasukan = pemasukanBulanIni && thisMonthItems.filter(tx => tx.type === "income").length
    ? pemasukanBulanIni / thisMonthItems.filter(tx => tx.type === "income").length
    : 0;

  const avgPengeluaran = pengeluaranBulanIni && thisMonthItems.filter(tx => tx.type === "expense").length
    ? pengeluaranBulanIni / thisMonthItems.filter(tx => tx.type === "expense").length
    : 0;

  // Kategori teratas bulan ini
  const kategoriPengeluaran = {};
  thisMonthItems
    .filter(tx => tx.type === "expense")
    .forEach(tx => {
      kategoriPengeluaran[tx.category] = (kategoriPengeluaran[tx.category] || 0) + Number(tx.amount);
    });
  let topKategori = "-";
  if (Object.keys(kategoriPengeluaran).length) {
    topKategori = Object.entries(kategoriPengeluaran)
      .sort((a, b) => b[1] - a[1])[0][0];
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Navbar user={user} />
      
      <main className="p-6 max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center">
            💳 Transaksi
          </h1>
          <p className="text-gray-600">Kelola pemasukan dan pengeluaran Anda</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                ➕ Tambah Transaksi Baru
              </h2>
              <TransactionForm />
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                📊 Transaksi Terbaru
              </h2>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>💡 Tips: Klik untuk menghapus transaksi</span>
              </div>
            </div>
            <TransactionList />
          </div>
        </div>
        
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-sm">
            <div className="text-center">
              <div className="text-2xl mb-2">📈</div>
              <div className="text-sm text-gray-600">Bulan Ini</div>
              <div className="font-semibold text-gray-800">
                {jumlahTransaksiBulanIni} Transaksi
              </div>
            </div>
          </div>
          
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-sm">
            <div className="text-center">
              <div className="text-2xl mb-2">💰</div>
              <div className="text-sm text-gray-600">Rata-rata Pemasukan</div>
              <div className="font-semibold text-green-600">
                {avgPemasukan.toLocaleString('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 })}
              </div>
            </div>
          </div>
          
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-sm">
            <div className="text-center">
              <div className="text-2xl mb-2">💸</div>
              <div className="text-sm text-gray-600">Rata-rata Pengeluaran</div>
              <div className="font-semibold text-red-600">
                {avgPengeluaran.toLocaleString('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 })}
              </div>
            </div>
          </div>
          
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-sm">
            <div className="text-center">
              <div className="text-2xl mb-2">🎯</div>
              <div className="text-sm text-gray-600">Kategori Teratas</div>
              <div className="font-semibold text-gray-800">{topKategori}</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}