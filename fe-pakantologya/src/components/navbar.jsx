import { Bell, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Logout from "./logout";


const Navbar = () => {
  const [open, setOpen] = useState(false); // dropdown user
  const [notifOpen, setNotifOpen] = useState(false); // dropdown notif

  const userRef = useRef(null);
  const notifRef = useRef(null);

  // close dropdown saat klik di luar
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userRef.current && !userRef.current.contains(event.target)) {
        setOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="flex items-center justify-between bg-sky-100 px-6 py-3 shadow relative z-50">
      {/* Logo */}
      <div className="flex items-center gap-2 text-lg font-bold text-gray-800">
        <img src="/src/assets/logo-ikan.svg" alt="Logo" className="w-6 h-6" />
        PAKANTOLOGYA
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Notifikasi */}
        <div className="relative" ref={notifRef}>
          <button
            className="p-2 rounded-full hover:bg-sky-200 relative"
            onClick={() => setNotifOpen((prev) => !prev)}
          >
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
              2
            </span>
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-64 rounded-lg bg-white shadow-md border p-2 z-50">
              <p className="px-4 py-2 text-sm text-gray-700 border-b">
                🔔 Notifikasi
              </p>
              <div className="max-h-40 overflow-y-auto">
                <p className="px-4 py-2 text-sm hover:bg-sky-100">
                  Waktunya memberi makan ikan 🐟
                </p>
                <p className="px-4 py-2 text-sm hover:bg-sky-100">
                  Sensor mendeteksi ikan kurang aktif ⚠️
                </p>
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative" ref={userRef}>
          <button
            className="p-2 rounded-full hover:bg-sky-200"
            onClick={() => setOpen((prev) => !prev)}
          >
            <User size={20} />
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-40 rounded-lg bg-white shadow-md border p-2 z-50">
              <Link
                to="/profile"
                className="block px-4 py-2 rounded hover:bg-sky-100"
              >
                Profile
              </Link>
              <Link
                to="/pengaturan"
                className="block px-4 py-2 rounded hover:bg-sky-100"
              >
                Settings
              </Link>
              <button
                onClick={() => console.log("Logout clicked")}
                className="block w-full text-left px-4 py-2 rounded hover:bg-red-100 text-red-600"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
