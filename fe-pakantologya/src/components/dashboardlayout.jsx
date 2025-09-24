import { BarChart3, Bell, Bot, Fish, Home, Settings, User, UtensilsCrossed } from 'lucide-react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import Footer from "./footer"; 
import { useState, useRef, useEffect } from "react";

// --- Komponen Header ---
const Header = () => {
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const notifRef = useRef(null);
  const userRef = useRef(null);

  // Klik di luar menutup dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false);
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="relative z-50 flex items-center justify-between border-b border-gray-200 bg-white p-4 shadow-sm h-[68px]">
      {/* Logo */}
      <div className="flex items-center gap-x-3">
        <Fish size={28} className="text-blue-600" />
        <h1 className="text-xl font-bold">PAKANTOLOGYA</h1>
      </div>

      {/* Icons */}
      <div className="flex items-center gap-x-4">
        {/* Notifikasi */}
        <div className="relative" ref={notifRef}>
          <button
            className="p-2 rounded-full hover:bg-sky-200 relative"
            onClick={() => setNotifOpen((prev) => !prev)}
          >
            <Bell size={22} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
              2
            </span>
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-64 rounded-lg bg-white shadow-md border p-2 z-50">
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 px-2 py-1 hover:bg-sky-100 rounded">
                  <UtensilsCrossed size={18} className="text-green-500" />
                  <span className="text-sm">Waktunya memberi makan ikan</span>
                </div>
                <div className="flex items-center gap-2 px-2 py-1 hover:bg-sky-100 rounded">
                  <Fish size={18} className="text-blue-500" />
                  <span className="text-sm">Sensor mendeteksi ikan kurang aktif</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User */}
        <div className="relative" ref={userRef}>
          <button
            className="p-2 rounded-full hover:bg-sky-200"
            onClick={() => setUserOpen((prev) => !prev)}
          >
            <User size={22} />
          </button>

          {userOpen && (
            <div className="absolute right-0 mt-2 w-40 rounded-lg bg-white shadow-md border p-2 z-50">
              {/* Nama user opsional */}
              <p className="px-4 py-2 text-sm font-medium text-gray-700 border-b">
                Joe
              </p>

              {/* Settings */}
              <Link
                className="block px-4 py-2 rounded hover:bg-sky-100"
                to="/pengaturan"
              >
                Settings
              </Link>

              {/* Logout */}
              <button
                className="block w-full text-left px-4 py-2 rounded hover:bg-red-100 text-red-600"
                onClick={() => console.log("Logout clicked")}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

// --- Komponen Sidebar ---
const Sidebar = () => {
  const location = useLocation();
  
  const menuItems = [
    { name: "Home", icon: <Home size={20} />, path: "/dashboard" },
    { name: "Feeding Control", icon: <UtensilsCrossed size={20} />, path: "/feeding-control" },
    { name: "AI Monitoring", icon: <Bot size={20} />, path: "/ai-monitoring" },
    { name: "Statistika", icon: <BarChart3 size={20} />, path: "/statistika" },
    { name: "Pengaturan", icon: <Settings size={20} />, path: "/pengaturan" },
  ];

  return (
    <aside className="w-64 bg-blue-100 p-4 h-[calc(100vh-68px)]">
      <nav>
        <ul className="space-y-5 mt-8">
          {menuItems.map((item) => (
            <li key={item.name}>
              <Link
                to={item.path}
                className={`flex items-center rounded-lg p-2 font-medium transition-colors ${
                  location.pathname === item.path
                    ? "bg-blue-300 text-blue-900"
                    : "text-gray-700 hover:bg-blue-200"
                }`}
              >
                <span className="mr-2">{item.icon}</span>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

// --- Komponen Layout Utama ---
const DashboardLayout = () => {
  return (
    <div className="h-screen w-full bg-gradient-to-br from-sky-100 to-blue-200">
      {/* Header */}
      <Header />

      {/* Sidebar + Main */}
      <div className="flex h-[calc(100vh-68px)]">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6 pt-10 relative">
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default DashboardLayout;
