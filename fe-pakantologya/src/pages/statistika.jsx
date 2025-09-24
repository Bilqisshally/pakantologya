import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const Statistika = () => {
  const [trendData, setTrendData] = useState([]);
  const [comparisonData, setComparisonData] = useState([]);

  // contoh dummy dulu, nanti bisa diganti fetch API
  useEffect(() => {
    // Data konsumsi harian untuk grafik tren
    setTrendData([
      { name: "Senin", konsumsi: 15 },
      { name: "Selasa", konsumsi: 20 },
      { name: "Rabu", konsumsi: 18 },
      { name: "Kamis", konsumsi: 25 },
      { name: "Jumat", konsumsi: 22 },
    ]);

    // Data perbandingan (hari, minggu, bulan)
    setComparisonData([
      { name: "Hari Ini", value: 15 },
      { name: "Minggu Ini", value: 105 },
      { name: "Bulan Ini", value: 450 },
    ]);
  }, []);

  const COLORS = ["#60a5fa", "#34d399", "#fbbf24"];

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Ringkasan Pakan */}
      <div className="bg-white rounded-2xl shadow p-4">
        <h2 className="font-semibold mb-2">Ringkasan Pakan</h2>
        <p>
          Hari ini: <b>15 gram</b>
        </p>
        <p>
          Minggu ini: <b>105 gram</b>
        </p>
        <p>
          Bulan ini: <b>450 gram</b>
        </p>
      </div>

      {/* Grafik Tren */}
      <div className="bg-white rounded-2xl shadow p-4">
        <h2 className="font-semibold mb-4">Grafik Tren</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={trendData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="konsumsi" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Perbandingan Konsumsi */}
      <div className="bg-white rounded-2xl shadow p-4 md:col-span-2">
        <h2 className="font-semibold mb-4">Perbandingan Konsumsi Pakan</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={comparisonData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {comparisonData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Statistika;
