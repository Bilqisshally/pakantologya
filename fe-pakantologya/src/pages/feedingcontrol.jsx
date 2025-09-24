import { PlusCircle, Power } from 'lucide-react';

const FeedingControl = () => {
  return (
    // Konten grid untuk halaman Feeding Control
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      
      {/* Kolom Kiri */}
      <div className="space-y-6">
        {/* Kartu: Pengaturan Jadwal */}
        <div className="rounded-xl border border-white/50 bg-white/70 p-5 shadow-sm backdrop-blur-sm">
          <h3 className="mb-4 font-semibold text-gray-800">Pengaturan Jadwal Pakan</h3>
          <button className="flex w-full items-center justify-center gap-x-2 rounded-lg bg-blue-500 py-3 font-bold text-white shadow-md transition hover:bg-blue-600">
            <Power size={20} /> Feed Now
          </button>
        </div>

        {/* Kartu: Tambah Jadwal Baru */}
        <div className="space-y-4 rounded-xl border border-white/50 bg-white/70 p-5 shadow-sm backdrop-blur-sm">
          <h3 className="font-semibold text-gray-800">Tambah Jadwal Baru</h3>
          <form className="space-y-3">
            <div>
              <label className="text-sm">Waktu</label>
              <input type="time" className="mt-1 w-full rounded-md border-gray-300 p-2 shadow-sm" defaultValue="08:00" />
            </div>
            <div>
              <label className="text-sm">Jumlah</label>
              <input type="text" className="mt-1 w-full rounded-md border-gray-300 p-2 shadow-sm" placeholder="cth: 5 gram" />
            </div>
            <button type="submit" className="flex w-full items-center justify-center gap-x-2 rounded-lg bg-green-500 py-2 font-bold text-white transition hover:bg-green-600">
              <PlusCircle size={20} /> Tambah
            </button>
          </form>
        </div>
      </div>
      
      {/* Kolom Kanan */}
      <div className="space-y-6">
        {/* Kartu: Riwayat Pemberian Pakan */}
        <div className="rounded-xl border border-white/50 bg-white/70 p-5 shadow-sm backdrop-blur-sm">
          <h3 className="mb-4 font-semibold text-gray-800">Riwayat Pemberian Pakan</h3>
          <div className="space-y-2 text-sm">
            <div className="grid grid-cols-3 font-bold">
              <span>Tgl</span><span>Waktu</span><span>Jumlah</span>
            </div>
            <div className="grid grid-cols-3 text-gray-600">
              <span>08/09</span><span>09:01</span><span>5 gram</span>
            </div>
            <div className="grid grid-cols-3 text-gray-600">
              <span>07/09</span><span>19:02</span><span>5 gram</span>
            </div>
            <div className="grid grid-cols-3 text-gray-600">
              <span>07/09</span><span>09:00</span><span>5 gram</span>
            </div>
          </div>
        </div>

        {/* Kartu: Jadwal Aktif */}
        <div className="space-y-3 rounded-xl border border-white/50 bg-white/70 p-5 shadow-sm backdrop-blur-sm">
          <h3 className="font-semibold text-gray-800">Jadwal Aktif</h3>
          <div className="flex justify-between rounded-md bg-gray-100 p-2">
            <span>09:00</span><span>5 gram</span><span className="font-semibold text-green-600">Auto</span>
          </div>
          <div className="flex justify-between rounded-md bg-gray-100 p-2">
            <span>19:00</span><span>5 gram</span><span className="font-semibold text-green-600">Auto</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeedingControl;