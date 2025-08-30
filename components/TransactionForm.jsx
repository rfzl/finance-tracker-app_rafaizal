"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { createTransaction } from "../features/transactions/transactionSlice";
import { useState } from "react";

const validationSchema = Yup.object({
  type: Yup.string().required("Jenis transaksi wajib diisi"),
  amount: Yup.number().positive("Jumlah harus lebih dari 0").required("Jumlah wajib diisi"),
  category: Yup.string().required("Kategori wajib diisi"),
  date: Yup.date().required("Tanggal wajib diisi"),
});

const categories = {
  income: ["Gaji", "Freelance", "Investasi", "Hadiah", "Lainnya"],
  expense: ["Makanan", "Transportasi", "Belanja", "Tagihan", "Hiburan", "Kesehatan", "Pendidikan", "Lainnya"]
};

const categoryIcons = {
  Gaji: "💼", Freelance: "💻", Investasi: "📈", Hadiah: "🎁",
  Makanan: "🍽️", Transportasi: "🚗", Belanja: "🛍️", Tagihan: "📄", 
  Hiburan: "🎬", Kesehatan: "🏥", Pendidikan: "📚", Lainnya: "📝"
};

export default function TransactionForm() {
  const [selectedType, setSelectedType] = useState("income");
  const dispatch = useDispatch();

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6">
        <h3 className="text-xl font-bold text-white flex items-center">
          <span className="mr-2">✨</span>
          Tambah Transaksi
        </h3>
        <p className="text-purple-100 text-sm">Catat aktivitas keuangan Anda</p>
      </div>
      
      <div className="p-6">
        <Formik
          initialValues={{ type: "income", amount: "", category: "", date: "" }}
          validationSchema={validationSchema}
          onSubmit={(values, { resetForm, setSubmitting }) => {
            dispatch(createTransaction(values));
            resetForm();
            setSubmitting(false);
          }}
        >
          {({ values, setFieldValue, isSubmitting }) => (
            <Form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Jenis Transaksi
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setFieldValue('type', 'income');
                      setFieldValue('category', '');
                      setSelectedType('income');
                    }}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-center space-x-2 ${
                      values.type === 'income'
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-200 hover:border-green-300 text-gray-600'
                    }`}
                  >
                    <span className="text-2xl">💰</span>
                    <span className="font-medium">Pemasukan</span>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => {
                      setFieldValue('type', 'expense');
                      setFieldValue('category', '');
                      setSelectedType('expense');
                    }}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-center space-x-2 ${
                      values.type === 'expense'
                        ? 'border-red-500 bg-red-50 text-red-700'
                        : 'border-gray-200 hover:border-red-300 text-gray-600'
                    }`}
                  >
                    <span className="text-2xl">💸</span>
                    <span className="font-medium">Pengeluaran</span>
                  </button>
                </div>
                <Field name="type" type="hidden" />
                <ErrorMessage name="type" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Jumlah
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <span className="text-gray-500 text-lg">Rp</span>
                  </div>
                  <Field
                    name="amount"
                    type="number"
                    placeholder="0"
                    className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-lg font-semibold bg-gray-50"
                  />
                </div>
                <ErrorMessage name="amount" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Kategori
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {categories[values.type].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFieldValue('category', cat)}
                      className={`p-3 rounded-xl border transition-all duration-200 flex items-center space-x-2 text-sm ${
                        values.category === cat
                          ? values.type === 'income'
                            ? 'border-green-500 bg-green-50 text-green-700'
                            : 'border-red-500 bg-red-50 text-red-700'
                          : 'border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <span className="text-lg">{categoryIcons[cat]}</span>
                      <span className="font-medium">{cat}</span>
                    </button>
                  ))}
                </div>
                <Field name="category" type="hidden" />
                <ErrorMessage name="category" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Tanggal
                </label>
                <Field
                  name="date"
                  type="date"
                  className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-gray-50"
                />
                <ErrorMessage name="date" component="div" className="text-red-500 text-sm mt-1" />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-200 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${
                  values.type === 'income'
                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700'
                    : 'bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700'
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Menambah Transaksi...
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-2">
                    <span>✨</span>
                    <span>Tambah Transaksi</span>
                  </div>
                )}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}