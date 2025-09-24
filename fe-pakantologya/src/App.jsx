import { Route, Routes } from "react-router-dom";
import DashboardLayout from "./components/dashboardlayout.jsx";
import Footer from "./components/footer.jsx";

import AiMonitoring from "./pages/aimonitoring.jsx";
import Dashboard from "./pages/dashboard.jsx";
import FeedingControl from "./pages/feedingcontrol.jsx";
import Login from "./pages/login.jsx";
import Opening from "./pages/opening.jsx";
import Pengaturan from "./pages/pengaturan.jsx";
import Profile from "./pages/profile.jsx";
import Signup from "./pages/signup.jsx";
import Statistika from "./pages/statistika.jsx";

function App() {
  return (
    <Routes>
      {/* Rute tanpa layout */}
      <Route path="/" element={<Opening />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Rute dengan DashboardLayout */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/feeding-control" element={<FeedingControl />} />
        <Route path="/ai-monitoring" element={<AiMonitoring />} />
        <Route path="/statistika" element={<Statistika />} />
        <Route path="/pengaturan" element={<Pengaturan />} />
        <Route path="/profile" element={<Profile />} /> 
        <Route path="/footer" element={<Footer />} /> 
        
      </Route>
    </Routes>
  );
}

export default App;
