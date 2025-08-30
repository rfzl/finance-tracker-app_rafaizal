"use client";
import { Pie, Line, Bar } from "react-chartjs-2";
import { useSelector } from "react-redux";
import { Chart, ArcElement, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend } from "chart.js";
Chart.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend);

export default function Charts() {
  const { items } = useSelector((state) => state.transactions);

  const expenseByCategory = items
    .filter((tx) => tx.type === "expense")
    .reduce((acc, cur) => {
      acc[cur.category] = (acc[cur.category] || 0) + Number(cur.amount);
      return acc;
    }, {});
    
  const pieData = {
    labels: Object.keys(expenseByCategory),
    datasets: [{ 
      data: Object.values(expenseByCategory), 
      backgroundColor: [
        "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FECA57", 
        "#FF9FF3", "#54A0FF", "#5F27CD", "#00D2D3", "#FF9F43"
      ],
      borderWidth: 0,
      hoverBorderWidth: 3,
      hoverBorderColor: "#fff"
    }]
  };

  const byMonth = {};
  items.forEach(tx => {
    const month = new Date(tx.date).toLocaleString('id-ID', { month: 'short', year: 'numeric' });
    byMonth[month] = (byMonth[month] || 0) + Number(tx.amount) * (tx.type === "income" ? 1 : -1);
  });
  
  const lineData = {
    labels: Object.keys(byMonth),
    datasets: [{
      label: "Aliran Bersih",
      data: Object.values(byMonth),
      borderColor: "#4ECDC4",
      backgroundColor: "rgba(78, 205, 196, 0.1)",
      fill: true,
      tension: 0.4,
      pointBackgroundColor: "#4ECDC4",
      pointBorderColor: "#fff",
      pointBorderWidth: 3,
      pointRadius: 6,
      pointHoverRadius: 8
    }]
  };

  const totalIncome = items.filter(tx => tx.type === "income").reduce((acc, cur) => acc + Number(cur.amount), 0);
  const totalExpense = items.filter(tx => tx.type === "expense").reduce((acc, cur) => acc + Number(cur.amount), 0);
  
  const barData = {
    labels: ["Pemasukan", "Pengeluaran"],
    datasets: [{
      label: "Jumlah Total",
      data: [totalIncome, totalExpense],
      backgroundColor: [
        "rgba(78, 205, 196, 0.8)",
        "rgba(255, 107, 107, 0.8)"
      ],
      borderColor: [
        "#4ECDC4",
        "#FF6B6B"
      ],
      borderWidth: 2,
      borderRadius: 8,
      borderSkipped: false,
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
          font: {
            size: 12
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true
      }
    }
  };

  const lineOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  };

  const barOptions = {
    ...chartOptions,
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">📊 Analisis Keuangan</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            🥧 Pengeluaran per Kategori
          </h3>
          <div className="h-64">
            {Object.keys(expenseByCategory).length > 0 ? (
              <Pie data={pieData} options={chartOptions} />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <div className="text-4xl mb-2">📊</div>
                  <p>Belum ada data pengeluaran</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            📈 Saldo Bulanan
          </h3>
          <div className="h-64">
            {Object.keys(byMonth).length > 0 ? (
              <Line data={lineData} options={lineOptions} />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <div className="text-4xl mb-2">📈</div>
                  <p>Belum ada data tren</p>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="bg-white/70 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            📊 Pemasukan & Pengeluaran
          </h3>
          <div className="h-64">
            {(totalIncome > 0 || totalExpense > 0) ? (
              <Bar data={barData} options={barOptions} />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <div className="text-4xl mb-2">📊</div>
                  <p>Belum ada data transaksi</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}