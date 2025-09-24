import { BellRing, BrainCircuit, Camera, CheckCircle2 } from "lucide-react";

const AiMonitoring = () => {
  return (
    <div className="space-y-6">
      {/* Webcam full width */}
      <div className="flex min-h-[280px] flex-col items-center justify-center rounded-xl border border-white/50 bg-gray-700/20 p-10 text-center text-gray-600 shadow-sm backdrop-blur-sm">
        <Camera size={48} className="mb-5" />
        <h3 className="font-semibold">Webcam memantau ikan</h3>
        <p className="text-sm">4 ikan terdeteksi</p>
      </div>

      {/* Grid untuk 3 kartu kecil */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Alert & History */}
        <div className="flex flex-col justify-center items-center text-center gap-y-3 h-full rounded-xl border border-white/50 bg-white/70 p-5 shadow-sm backdrop-blur-sm h-80">
          <BellRing size={22} className="text-yellow-500 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-gray-800">Alert & History</h3>
            <p className="text-sm text-gray-600">
              Ikan koi kurang aktif, perlu diperhatikan.
            </p>
          </div>
        </div>

        {/* Analisis kelakuan */}
        <div className="flex flex-col justify-center items-center text-center gap-y-3 h-full rounded-xl border border-white/50 bg-white/70 p-5 shadow-sm backdrop-blur-sm h-80">
          <CheckCircle2 size={22} className="text-green-500 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-gray-800">Analisis kelakuan ikan</h3>
            <p className="font-bold text-gray-700">Aktif</p>
            <p className="text-sm text-gray-600">Ikan terlihat normal</p>
          </div>
        </div>

        {/* Rekomendasi Pakan */}
        <div className="flex flex-col justify-center items-center text-center gap-y-3 h-full rounded-xl border border-white/50 bg-white/70 p-5 shadow-sm backdrop-blur-sm h-80">
          <BrainCircuit size={22} className="text-indigo-500 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-gray-800">Rekomendasi pakan dari AI</h3>
            <p className="text-sm text-gray-600">
              Berdasarkan aktivitas, tidak perlu pakan tambahan saat ini.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AiMonitoring;
