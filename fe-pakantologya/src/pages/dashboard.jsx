import { Brain, ClipboardList, Lightbulb, PackageCheck, Power } from "lucide-react";

// Helper: status color
const statusClass = (status) =>
  status === "Online"
    ? "text-green-600 font-semibold"
    : "text-red-600 font-semibold";

const Dashboard = () => {
  // contoh dummy data (bisa diganti API/props)
  const suhu = 26; // suhu air
  const ph = 7.2; // pH air
  const ikan = 4; // jumlah ikan

  // progress bar status akuarium (contoh: normal kalau suhu 24–28)
  const normalRange = { min: 24, max: 28 };
  const progress =
    ((suhu - normalRange.min) / (normalRange.max - normalRange.min)) * 100;

  return (
    <div className="mx-auto max-w-8xl space-y-8 px-6">
      {/* Status Akuarium */}
      <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-5 shadow-sm lg:col-span-4 hover:shadow-md transition">
        <h3 className="font-semibold text-gray-800">Status Akuarium</h3>
        <div className="mt-10 grid grid-cols-3 gap-5 text-center text-sm font-semibold">
          <p>{ikan} Ikan</p>
          <p>Suhu {suhu}°C</p>
          <p>Ph {ph}</p>
        </div>
        <div className="mt-20 h-2 w-full rounded-full bg-gray-200 overflow-hidden">
          <div
            className="h-2 rounded-full bg-green-500 transition-all duration-500"
            style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
          ></div>
        </div>
        <div className="mt-20 flex justify-between text-xs text-gray-500">
          <span>Di bawah normal</span>
          <span>Di atas normal</span>
        </div>
      </div>

      {/* Grid 4 kotak */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <Card title="Feeding Control">
          <button className="w-full rounded-lg bg-gradient-to-b from-blue-500 to-blue-600 py-2 mt-8 font-bold text-white shadow-md transition hover:shadow-lg">
            Feed Now
          </button>
          <div className="text-center mt-8">
            <p className="font-medium">Auto Mode</p>
            <p className="text-xs text-gray-500">Next feeding in: 2h</p>
          </div>
        </Card>

        <Card title="AI Activity Detection">
          <p className="text-sm mt-24">AI mendeteksi ikan aktif</p>
          <p className="text-xs text-gray-600 mt-5">Estimasi pakan : 5 gram</p>
        </Card>

        <Card
          title="Stok Pakan"
          icon={<PackageCheck size={18} className="text-gray-700" />}
        >
          <p className="text-lg mt-10 font-bold">75%</p>
          <div className="h-2 w-full rounded-full bg-gray-200 overflow-hidden">
            <div
              className="h-2 rounded-full bg-green-500 transition-all duration-500"
              style={{ width: "75%" }}
            ></div>
          </div>
        </Card>

        <Card
          title="Status Perangkat"
          icon={<Power size={18} className="text-gray-700" />}
        >
          <ul className="space-y-5 mt-5 text-xs">
            <li className="flex justify-between">
              <span>Mesin Pakan</span>
              <span className={statusClass("Online")}>Online</span>
            </li>
            <li className="flex justify-between">
              <span>Sensor Suhu</span>
              <span className={statusClass("Online")}>Online</span>
            </li>
            <li className="flex justify-between">
              <span>Kamera AI</span>
              <span className={statusClass("Offline")}>Offline</span>
            </li>
          </ul>
        </Card>
      </div>

      {/* Grid 3 kotak */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <Card
          title="Insight AI"
          icon={<Brain size={18} className="text-blue-600" />}
        >
          <p className="text-sm mt-10 text-gray-600">
            Aktivitas ikan naik 12% dibanding kemarin.
          </p>
        </Card>

        <Card
          title="Catatan Kesehatan"
          icon={<ClipboardList size={18} className="text-green-600" />}
        >
          <p className="text-sm mt-10 text-gray-600">
            90% ikan sehat, 1 butuh perhatian.
          </p>
        </Card>

        <Card
          title="Tips Perawatan"
          icon={<Lightbulb size={18} className="text-yellow-500" />}
        >
          <p className="text-sm mt-10 text-gray-600">
            Ganti 20% air tiap 2 minggu sekali.
          </p>
        </Card>
      </div>
    </div>
  );
};

// Reusable Card Component
const Card = ({ title, children, icon }) => (
  <div className="flex flex-col rounded-xl border border-sky-200 bg-sky-50/50 p-4 shadow-sm hover:shadow-md transition">
    <div className="flex items-center gap-x-2 mb-2">
      {icon}
      <h3 className="font-semibold text-gray-800">{title}</h3>
    </div>
    <div className="flex-1">{children}</div>
  </div>
);

export default Dashboard;
