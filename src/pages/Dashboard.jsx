import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { getCoursesForStudent, INITIAL_DUES } from "../data/unnData";
import {
  BookOpen,
  MessageSquare,
  Wallet,
  Compass,
  Bell,
  Megaphone,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";

const UNN_NEWS_SLIDES = [
  {
    id: 1,
    tag: "Admissions & Clearance",
    title: "2026/2027 Physical Clearance Ongoing at Faculty Offices",
    detail:
      "Freshers should upload O'Level & JAMB slips on the UNN portal before visiting.",
    badgeColor: "bg-emerald-100 text-emerald-900",
  },
  {
    id: 2,
    tag: "Academic Calendar",
    title: "First Semester Course Registration Portal Now Open",
    detail:
      "Ensure your total registered credit load does not exceed 24 units.",
    badgeColor: "bg-blue-100 text-blue-900",
  },
  {
    id: 3,
    tag: "Student Affairs",
    title: "Campus Hostel Balloting Opens for Paid Freshers & Finalists",
    detail:
      "Generate your hostel invoice early on the student portal after school fees.",
    badgeColor: "bg-amber-100 text-amber-900",
  },
  {
    id: 4,
    tag: "GSP Unit Notice",
    title: "GSP 101 & 111 Workbook Collection at Zik's Flats / SUB",
    detail:
      "Present your course registration printout to pick up official study manuals.",
    badgeColor: "bg-purple-100 text-purple-900",
  },
];

export default function Dashboard({ student, setStudent }) {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Unread notification counter (shows 1, 2, 3... only when > 0)
  const unreadCount = Number(localStorage.getItem("unn_unread_notifs") || 0);

  // Dynamically calculate Registered Units
  const coursesKey = `unn_courses_${student.department}_${student.level}`;
  const savedCourses = localStorage.getItem(coursesKey);
  const activeCourses = savedCourses
    ? JSON.parse(savedCourses)
    : getCoursesForStudent(student.department, student.level).map((c) => ({
        ...c,
        registered: true,
      }));

  const registeredUnits = activeCourses
    .filter((c) => c.registered)
    .reduce((sum, c) => sum + c.units, 0);

  // Dynamically calculate Pending Dues
  const duesKey = `unn_dues_${student.regNo}`;
  const savedDues = localStorage.getItem(duesKey);
  const activeDues = savedDues ? JSON.parse(savedDues) : INITIAL_DUES;

  const pendingDuesTotal = activeDues
    .filter((d) => !d.paid)
    .reduce((sum, d) => sum + d.amount, 0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % UNN_NEWS_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handleSignOut = async () => {
    if (supabase) await supabase.auth.signOut();
    localStorage.removeItem("unn_student");
    setStudent(null);
    navigate("/onboard");
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % UNN_NEWS_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + UNN_NEWS_SLIDES.length) % UNN_NEWS_SLIDES.length,
    );
  };

  const slide = UNN_NEWS_SLIDES[currentSlide];

  return (
    <div className="p-5 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <p className="text-xs text-gray-500">{student.campus}</p>
          <h1 className="text-xl font-bold text-gray-900">
            Hello, {student.name.split(" ")[0]} 👋
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate("/notifications")}
            title="Notifications"
            className="p-2.5 bg-white rounded-full border border-gray-200 text-gray-600 relative"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="min-w-[18px] h-[18px] px-1 bg-emerald-700 text-white text-[10px] font-bold rounded-full flex items-center justify-center absolute -top-1 -right-1">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            onClick={handleSignOut}
            title="Sign Out"
            className="p-2.5 bg-white rounded-full border border-gray-200 text-gray-600 hover:text-red-600"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>

      {/* Synced Student ID & Metrics Card */}
      <div className="bg-emerald-900 text-white p-5 rounded-2xl shadow-md">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-[11px] uppercase tracking-wider bg-white/15 px-2.5 py-0.5 rounded-full">
              {student.level}
            </span>
            <h2 className="text-lg font-bold mt-2">{student.department}</h2>
            <p className="text-xs text-emerald-200 mt-0.5">
              Reg: {student.regNo}
            </p>
          </div>
          <Link
            to="/admin"
            className="text-[10px] font-semibold bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-lg text-emerald-100"
          >
            Admin Demo
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/15 text-xs">
          <Link to="/academics" className="hover:opacity-90">
            <p className="text-emerald-200">Registered Units</p>
            <p
              className={`text-base font-bold ${
                registeredUnits > 24 ? "text-red-300" : "text-white"
              }`}
            >
              {registeredUnits} / 24 Units
            </p>
          </Link>
          <Link to="/finance" className="hover:opacity-90">
            <p className="text-emerald-200">Pending Dues</p>
            <p
              className={`text-base font-bold ${
                pendingDuesTotal === 0 ? "text-emerald-300" : "text-amber-300"
              }`}
            >
              {pendingDuesTotal === 0
                ? "All Cleared ✓"
                : `₦${pendingDuesTotal.toLocaleString()}`}
            </p>
          </Link>
        </div>
      </div>

      {/* Quick Campus Tools */}
      <div>
        <h3 className="text-sm font-bold text-gray-800 mb-3">
          Quick Campus Tools
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <Link
            to="/academics"
            className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm active:scale-95 transition"
          >
            <BookOpen size={22} className="text-emerald-700 mb-2" />
            <h4 className="text-sm font-bold text-gray-900">My Courses</h4>
            <p className="text-xs text-gray-500 mt-0.5">
              Check units & syllabus
            </p>
          </Link>

          <Link
            to="/spaces"
            className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm active:scale-95 transition"
          >
            <MessageSquare size={22} className="text-blue-600 mb-2" />
            <h4 className="text-sm font-bold text-gray-900">
              {student.level} Chat
            </h4>
            <p className="text-xs text-gray-500 mt-0.5">
              Dept forum & live room
            </p>
          </Link>

          <Link
            to="/finance"
            className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm active:scale-95 transition"
          >
            <Wallet size={22} className="text-amber-600 mb-2" />
            <h4 className="text-sm font-bold text-gray-900">Fees & Budget</h4>
            <p className="text-xs text-gray-500 mt-0.5">
              Track dues & spending
            </p>
          </Link>

          <Link
            to="/guide"
            className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm active:scale-95 transition"
          >
            <Compass size={22} className="text-purple-600 mb-2" />
            <h4 className="text-sm font-bold text-gray-900">UNN Guide</h4>
            <p className="text-xs text-gray-500 mt-0.5">
              Clearance & hostel tips
            </p>
          </Link>
        </div>
      </div>

      {/* Live UNN News Slideshow Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
            <Megaphone size={15} className="text-emerald-700" />
            <span>UNN Live Bulletin</span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={prevSlide}
              aria-label="Previous news"
              className="p-1 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next news"
              className="p-1 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="pt-1">
          <span
            className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-md mb-1.5 ${slide.badgeColor}`}
          >
            {slide.tag}
          </span>
          <h4 className="text-sm font-bold text-gray-900 leading-snug">
            {slide.title}
          </h4>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            {slide.detail}
          </p>
        </div>

        <div className="flex items-center justify-center gap-1.5 pt-1">
          {UNN_NEWS_SLIDES.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                currentSlide === idx
                  ? "w-5 bg-emerald-800"
                  : "w-1.5 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
