import { useState } from 'react';

const Pengaturan = () => {
  const [mode, setMode] = useState('auto'); // 'auto' or 'manual'

  return (
    <div className="rounded-xl border border-white/50 bg-white/70 p-6 shadow-sm backdrop-blur-sm">
      <h2 className="mb-6 text-2xl font-bold text-gray-800">Pengaturan</h2>
      
      <div className="space-y-6">
        {/* User Profile */}
        <div>
          <label className="mb-2 block font-semibold">User Profile</label>
          <input 
            type="text" 
            defaultValue="User Pakantologya" 
            className="w-full rounded-md border-gray-300 p-2 shadow-sm md:w-1/2" 
          />
        </div>

        {/* Waktu & Jumlah Pakan */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block font-semibold">Waktu Feeding Otomatis</label>
            <input 
              type="time" 
              className="w-full rounded-md border-gray-300 p-2 shadow-sm"
              defaultValue="09:00"
            />
          </div>
          <div>
            <label className="mb-2 block font-semibold">Jumlah Pakan</label>
            <input 
              type="text" 
              placeholder="cth: 5 gram" 
              className="w-full rounded-md border-gray-300 p-2 shadow-sm" 
            />
          </div>
        </div>

        {/* Mode */}
        <div>
          <label className="mb-2 block font-semibold">Mode</label>
          <div className="flex gap-x-2">
            <button 
              onClick={() => setMode('auto')}
              className={`rounded-lg px-6 py-2 font-semibold transition ${
                mode === 'auto' ? 'bg-blue-600 text-white' : 'bg-gray-200'
              }`}
            >
              Auto
            </button>
            <button 
              onClick={() => setMode('manual')}
              className={`rounded-lg px-6 py-2 font-semibold transition ${
                mode === 'manual' ? 'bg-blue-600 text-white' : 'bg-gray-200'
              }`}
            >
              Manual
            </button>
          </div>
        </div>
        
        {/* Notifikasi */}
        <div>
          <label className="mb-2 block font-semibold">Notifikasi</label>
          <input 
            type="text" 
            placeholder="Email atau Nomor Telepon" 
            className="w-full rounded-md border-gray-300 p-2 shadow-sm md:w-1/2" 
          />
        </div>
      </div>
    </div>
  );
};

export default Pengaturan;