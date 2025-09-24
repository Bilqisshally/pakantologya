import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import LogoIkan from '../assets/logo-ikan.svg';

const Signup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const password_confirmation = e.target.password_confirmation.value;

    try {
      const res = await fetch("http://127.0.0.1:8000/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, password_confirmation }),
        credentials: "include", // biar cookie sanctum ikut
      });

      const data = await res.json();

      if (res.ok) {
        console.log("Register sukses:", data);
        setSuccess("Pendaftaran berhasil! Silakan login.");
        setTimeout(() => navigate("/login"), 1500); // redirect otomatis ke login
      } else {
        setError(
          data.message ||
            (data.errors ? Object.values(data.errors).flat().join(", ") : "Register gagal")
        );
      }
    } catch (err) {
      console.error(err);
      setError("Tidak bisa konek ke server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md rounded-2xl bg-gradient-to-b from-[#86BBD8] to-[#4F86B5] p-8 shadow-2xl">
        {/* Header */}
        <div className="mb-8 text-center text-white">
          <img src={LogoIkan} alt="Logo" className="mx-auto mb-4 w-16" />
          <h1 className="text-3xl font-bold tracking-wider">DAFTAR AKUN</h1>
        </div>

        {/* Form */}
        <form onSubmit={handleSignup} className="space-y-6">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium text-white">
              Nama Lengkap
            </label>
            <input
              type="text"
              id="name"
              placeholder="Nama Anda"
              className="w-full rounded-lg border-gray-300 p-3 text-gray-800 shadow-sm focus:border-sky-500 focus:ring focus:ring-sky-200"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="email@contoh.com"
              className="w-full rounded-lg border-gray-300 p-3 text-gray-800 shadow-sm focus:border-sky-500 focus:ring focus:ring-sky-200"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-white">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="••••••••"
              className="w-full rounded-lg border-gray-300 p-3 text-gray-800 shadow-sm focus:border-sky-500 focus:ring focus:ring-sky-200"
              required
            />
          </div>

          <div>
            <label htmlFor="password_confirmation" className="mb-2 block text-sm font-medium text-white">
              Konfirmasi Password
            </label>
            <input
              type="password"
              id="password_confirmation"
              placeholder="••••••••"
              className="w-full rounded-lg border-gray-300 p-3 text-gray-800 shadow-sm focus:border-sky-500 focus:ring focus:ring-sky-200"
              required
            />
          </div>

          {/* Error / Success */}
          {error && <p className="text-red-200 text-sm">{error}</p>}
          {success && <p className="text-green-200 text-sm">{success}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#93C5FD] py-3 text-lg font-semibold text-[#2563EB] shadow-lg transition hover:bg-sky-200 active:scale-95 disabled:opacity-50"
          >
            {loading ? "Loading..." : "Daftar"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-white">
          Sudah punya akun?{' '}
          <Link to="/login" className="font-semibold hover:underline">
            Login di sini
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
