"use client";
import Link from "next/link";
import { signOut } from "firebase/auth";
import { auth } from "../app/firebase/config";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Navbar({ user }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  
  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-white/20 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <span className="text-xl">💰</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Personal Finance Tracker
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-1">
            <Link 
              href="/dashboard" 
              className="px-4 py-2 rounded-xl text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-all duration-200 font-medium flex items-center space-x-2"
            >
              <span>📊</span>
              <span>Dasbor</span>
            </Link>
            <Link 
              href="/transactions" 
              className="px-4 py-2 rounded-xl text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-all duration-200 font-medium flex items-center space-x-2"
            >
              <span>💳</span>
              <span>Transaksi</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-800">
                    {user.email?.split('@')[0]}
                  </div>
                  <div className="text-xs text-gray-500">Selamat datang!</div>
                </div>
                <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-sm text-white font-bold">
                    {user.email?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white font-medium rounded-xl hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-200 shadow-md flex items-center space-x-2"
                >
                  <span>🚪</span>
                  <span>Keluar</span>
                </button>
              </div>
            ) : (
              <Link 
                href="/login" 
                className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-xl hover:from-purple-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-200 shadow-md"
              >
                Masuk
              </Link>
            )}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-xl text-gray-700 hover:bg-gray-100 transition-colors duration-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="space-y-2">
              <Link 
                href="/dashboard" 
                className="block px-4 py-3 rounded-xl text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-all duration-200 font-medium flex items-center space-x-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <span>📊</span>
                <span>Dasbor</span>
              </Link>
              <Link 
                href="/transactions" 
                className="block px-4 py-3 rounded-xl text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-all duration-200 font-medium flex items-center space-x-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <span>💳</span>
                <span>Transaksi</span>
              </Link>
              
              {user ? (
                <div className="pt-2 border-t border-gray-200">
                  <div className="px-4 py-2 text-sm text-gray-600">
                    Masuk sebagai: {user.email}
                  </div>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all duration-200 font-medium flex items-center space-x-2"
                  >
                    <span>🚪</span>
                    <span>Keluar</span>
                  </button>
                </div>
              ) : (
                <Link 
                  href="/login" 
                  className="block px-4 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium text-center hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Masuk
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}