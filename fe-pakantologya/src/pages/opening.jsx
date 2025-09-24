import { useNavigate } from 'react-router-dom';

const Opening = () => {
  const navigate = useNavigate(); // 2. Inisialisasi useNavigate

  const handleNextClick = () => {
    // 3. Ganti alert dengan navigate ke halaman login
    navigate('/login'); 
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-y-6 bg-gradient-to-b from-[#86BBD8] to-[#4F86B5] p-4 text-white">
      
      {/* Bagian Logo (Ikan & Gelombang) */}
      <div className="relative mb-4 h-28 w-48">
        <img 
          src="/logo.svg"
          alt="Logo Pakantologya" 
          className="absolute left-1/2 top-0 z-20 w-24 -translate-x-1/2 drop-shadow-md" 
        />
        <div className="absolute bottom-0 z-10 flex w-full flex-col items-center gap-y-2">
          <div className="h-1.5 w-full rounded-full bg-black"></div>
          <div className="h-1.5 w-11/12 rounded-full bg-black"></div>
          <div className="h-1.5 w-10/12 rounded-full bg-black"></div>
        </div>
      </div>

      {/* Judul & Tagline */}
      <h1 className="text-5xl font-bold tracking-wider text-white drop-shadow-sm">
        PAKANTOLOGYA
      </h1>
      <p className="text-xl italic text-white/90">
        "Smart Feeding, Better Growth"
      </p>

      {/* Tombol Next */}
      <button 
        onClick={handleNextClick} // Fungsi ini sekarang akan memindahkan halaman
        className="mt-8 rounded-xl bg-[#93C5FD] px-12 py-3 text-xl font-semibold text-[#2563EB] shadow-lg transition hover:opacity-90 active:scale-95"
      >
        Next
      </button>

    </div>
  );
};

export default Opening;