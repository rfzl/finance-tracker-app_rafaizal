"use client";
import Navbar from "../components/Navbar";
import Charts from "../components/Charts";
import { useEffect, useState } from "react";
import { auth } from "../app/firebase/config";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { getTransactions } from "../features/transactions/transactionSlice";

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.transactions);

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

  const totalIncome = items
    .filter(tx => tx.type === "income")
    .reduce((sum, tx) => sum + Number(tx.amount), 0);

  const totalExpense = items
    .filter(tx => tx.type === "expense")
    .reduce((sum, tx) => sum + Number(tx.amount), 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <Navbar user={user} />
      <main className="p-6 max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Selamat datang kembali, {user?.email?.split('@')[0]}! 👋
          </h1>
          <p className="text-gray-600">Berikut ringkasan keuangan Anda</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-r from-green-400 to-green-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100">Total Pemasukan</p>
                <p className="text-2xl font-bold">
                  {totalIncome.toLocaleString('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 })}
                </p>
              </div>
              <div className="text-3xl">💰</div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-red-400 to-red-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-red-100">Total Pengeluaran</p>
                <p className="text-2xl font-bold">
                  {totalExpense.toLocaleString('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 })}
                </p>
              </div>
              <div className="text-3xl">💸</div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-blue-400 to-blue-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100">Saldo</p>
                <p className="text-2xl font-bold">
                  {balance.toLocaleString('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 })}
                </p>
              </div>
              <div className="text-3xl">📊</div>
            </div>
          </div>
        </div>

        <Charts />
      </main>
    </div>
  );
}