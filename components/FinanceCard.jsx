export default function FinanceCard({ tx, onDelete }) {
  const categoryIcons = {
    Makanan: "🍽️",
    Transportasi: "🚗",
    Belanja: "🛍️",
    Gaji: "💼",
    Lainnya: "📝"
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <div className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl ${
              tx.type === "income" 
                ? "bg-gradient-to-r from-green-400 to-emerald-500" 
                : "bg-gradient-to-r from-red-400 to-pink-500"
            }`}>
              {categoryIcons[tx.category] || "📝"}
            </div>
          </div>
          
          <div className="flex-grow">
            <div className="flex items-center space-x-2 mb-1">
              <span className="text-sm font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded-full">
                {tx.category}
              </span>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                tx.type === "income" 
                  ? "bg-green-100 text-green-700" 
                  : "bg-red-100 text-red-700"
              }`}>
                {tx.type === "income" ? "Pemasukan" : "Pengeluaran"}
              </span>
            </div>
            
            <div className={`text-2xl font-bold mb-1 ${
              tx.type === "income" ? "text-green-600" : "text-red-500"
            }`}>
              {tx.type === "income" ? "+" : "-"} {formatAmount(tx.amount)}
            </div>
            
            <div className="flex items-center text-sm text-gray-500">
              <span className="mr-2">📅</span>
              {formatDate(tx.date)}
            </div>
          </div>
        </div>
        
        <div className="flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={onDelete}
            className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white text-sm font-medium rounded-xl hover:from-red-600 hover:to-red-700 transform hover:scale-105 transition-all duration-200 shadow-md flex items-center space-x-1"
          >
            <span>🗑️</span>
            <span>Hapus</span>
          </button>
        </div>
      </div>
    </div>
  );
}