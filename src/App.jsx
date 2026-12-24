import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import BottomNav from "./components/BottomNav";

import Landing from "./pages/Landing";
import Onboard from "./pages/Onboard";
import Dashboard from "./pages/Dashboard";
import Academics from "./pages/Academics";
import Spaces from "./pages/Spaces";
import Finance from "./pages/Finance";
import Guide from "./pages/Guide";
import Notifications from "./pages/Notifications";
import Admin from "./pages/Admin";

function AppLayout({ student, setStudent }) {
  const location = useLocation();
  const hideNavRoutes = ["/", "/onboard", "/admin"];
  const showBottomNav = !hideNavRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen bg-slate-50 relative overflow-hidden">
      {/* Blurred Green Background Floaties (Visible on wider screens/laptops) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-emerald-400/25 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 -right-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 left-1/4 w-80 h-80 bg-teal-400/25 rounded-full blur-3xl"></div>
        <div className="absolute top-16 right-1/4 w-48 h-48 bg-emerald-300/30 rounded-full blur-2xl"></div>
      </div>

      {/* Main Mobile App Container */}
      <div
        className={`max-w-md mx-auto min-h-screen bg-gray-50 shadow-xl relative z-10 ${showBottomNav ? "pb-24" : ""}`}
      >
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route
            path="/onboard"
            element={<Onboard setStudent={setStudent} />}
          />
          <Route
            path="/dashboard"
            element={
              student ? (
                <Dashboard student={student} setStudent={setStudent} />
              ) : (
                <Navigate to="/onboard" />
              )
            }
          />
          <Route
            path="/academics"
            element={
              student ? (
                <Academics student={student} />
              ) : (
                <Navigate to="/onboard" />
              )
            }
          />
          <Route
            path="/spaces"
            element={
              student ? (
                <Spaces student={student} />
              ) : (
                <Navigate to="/onboard" />
              )
            }
          />
          <Route
            path="/finance"
            element={
              student ? (
                <Finance student={student} />
              ) : (
                <Navigate to="/onboard" />
              )
            }
          />
          <Route
            path="/guide"
            element={
              student ? <Guide student={student} /> : <Navigate to="/onboard" />
            }
          />
          <Route
            path="/notifications"
            element={
              student ? (
                <Notifications student={student} />
              ) : (
                <Navigate to="/onboard" />
              )
            }
          />
          <Route path="/admin" element={<Admin />} />
        </Routes>

        {showBottomNav && <BottomNav />}
      </div>
    </div>
  );
}

export default function App() {
  const [student, setStudent] = useState(() => {
    const saved = localStorage.getItem("unn_student");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (student) {
      localStorage.setItem("unn_student", JSON.stringify(student));
    }
  }, [student]);

  return (
    <BrowserRouter>
      <AppLayout student={student} setStudent={setStudent} />
    </BrowserRouter>
  );
}
