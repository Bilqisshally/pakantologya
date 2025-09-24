import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:8000/api/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`, // pakai token login
        },
      });

      if (!response.ok) {
        throw new Error("Gagal logout");
      }

      // hapus token dari localStorage
      localStorage.removeItem("token");

      // redirect ke login
      navigate("/login");
    } catch (error) {
      console.error("Error saat logout:", error);
      alert("Logout gagal, coba lagi.");
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
    >
      Logout
    </button>
  );
};

export default Logout;
