import { useState } from "react";
import {
  Search,
  Compass,
  ChevronDown,
  ChevronUp,
  MapPin,
  ShieldCheck,
  BookOpen,
  Home,
} from "lucide-react";

const GUIDE_ITEMS = [
  {
    id: 1,
    category: "Clearance",
    title: "UNN Fresher Physical & Online Clearance Steps",
    campus: "All Campuses",
    summary: "Documents required at Admissions Office & Faculty Officer.",
    steps: [
      "Print your JAMB Admission Letter, UNN Admission Notification Slip, and Acceptance Fee Receipt.",
      "Upload O'Level results (WAEC/NECO) and Birth Certificate/Age Declaration on the UNN portal.",
      "Visit your Faculty Officer and Departmental Office with 6 passport photographs and file jackets.",
      "Complete Medical Screening at the UNN Medical Centre (bring chest X-ray & lab test slips).",
    ],
  },
  {
    id: 2,
    category: "Hostels",
    title: "Campus Hostel Balloting & Off-Campus Areas",
    campus: "Nsukka Campus",
    summary: "How hostel allocation works + safe off-campus areas.",
    steps: [
      "Hostel accommodation opens on the UNN portal right after school fees payment—apply immediately.",
      "Popular female hostels: Bello, Akintola, Okpara, Isa Kaita, Eyo Ita. Male hostels: Eni Njoku, Alvan Ikoku, Mbanefo.",
      "If staying off-campus in Nsukka, common student areas include Odim, Hilltop, Behind Flat, and Green House.",
      "Always inspect water/power supply and confirm landlord receipts before paying off-campus rent.",
    ],
  },
  {
    id: 3,
    category: "Academics",
    title: "Mastering GSP Courses & CBT Exams",
    campus: "All Campuses",
    summary: "How to pass General Studies (GSP 101, 111, 201, 202) easily.",
    steps: [
      "Register all GSP courses on time on the UNN portal—missing portal registration means no result.",
      "Attend GSP lectures and buy the official departmental/GSP workbooks for continuous assessment (CA).",
      "Practice past CBT questions at least 2 weeks before exams at Nnamdi Azikiwe Library or CET.",
      "Arrive at the CBT center 45 minutes early with your printed Exam Pass and Student ID card.",
    ],
  },
  {
    id: 4,
    category: "Campus Life",
    title: "Key Landmarks & Transport Around Nsukka",
    campus: "Nsukka Campus",
    summary: "Navigating Freedom Square, SUB, Zik's Flats & Gates.",
    steps: [
      "Student Union Building (SUB) is the hub for student affairs, photocopying, and snacks.",
      "Nnamdi Azikiwe Library offers quiet reading halls, e-library access, and reliable power for night class.",
      "Campus shuttles and keke run from Main Gate, Odim Gate, and Beach Junction at fixed student fares.",
      "Keep emergency contacts for UNN Security Department saved on your phone.",
    ],
  },
  {
    id: 5,
    category: "Hostels",
    title: "UNEC Hostel & Campus Navigation",
    campus: "Enugu Campus (UNEC)",
    summary: "Essential tips for students at Enugu Campus.",
    steps: [
      "Major UNEC hostels include Mariere, Manuwa, Lady Ibiam, and Presidential Hostel.",
      "Off-campus students commonly stay around Kenyatta, Ogui Road, Maryland, or Independence Layout.",
      "Verify faculty clearance at the UNEC Deputy Registrar's office early in the semester.",
    ],
  },
];

const CATEGORIES = ["All", "Clearance", "Hostels", "Academics", "Campus Life"];

export default function Guide({ student }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [openId, setOpenId] = useState(1);

  const filteredGuides = GUIDE_ITEMS.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.summary.toLowerCase().includes(search.toLowerCase()) ||
      item.steps.some((step) =>
        step.toLowerCase().includes(search.toLowerCase()),
      );
    return matchesCategory && matchesSearch;
  });

  const toggleCard = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="p-5 space-y-5">
      {/* Header */}
      <div className="pt-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 uppercase tracking-wider">
          <Compass size={14} />
          <span>{student.campus}</span>
        </div>
        <h1 className="text-xl font-bold text-gray-900 mt-0.5">
          UNN Survival Guide
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          Verified steps for clearance, hostels, GSP exams & campus life.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search size={18} className="text-gray-400 absolute left-3.5 top-3.5" />
        <input
          type="text"
          placeholder="Search clearance, hostel, GSP, library..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full text-base pl-10 pr-4 py-3 rounded-2xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:border-emerald-700"
        />
      </div>

      {/* Horizontal Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
              activeCategory === cat
                ? "bg-emerald-800 text-white shadow-sm"
                : "bg-white text-gray-600 border border-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Departmental Tip Banner */}
      <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-2xl flex items-start gap-3">
        <ShieldCheck size={20} className="text-emerald-700 shrink-0 mt-0.5" />
        <div>
          <h3 className="text-xs font-bold text-emerald-900">
            {student.department} ({student.level}) Tip
          </h3>
          <p className="text-xs text-emerald-800/90 mt-0.5 leading-relaxed">
            Always pick up your departmental handbook from your Course Adviser
            before registering electives so you don't miss compulsory core
            units.
          </p>
        </div>
      </div>

      {/* Guide Accordion List */}
      <div className="space-y-3">
        {filteredGuides.length === 0 ? (
          <div className="bg-white p-6 rounded-2xl border border-gray-200 text-center">
            <p className="text-sm font-semibold text-gray-700">
              No matching guide found
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Try searching another keyword like "hostel" or "GSP".
            </p>
          </div>
        ) : (
          filteredGuides.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => toggleCard(item.id)}
                  className="w-full p-4 text-left flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                        {item.category}
                      </span>
                      <span className="text-[11px] text-gray-400 flex items-center gap-0.5">
                        <MapPin size={11} />
                        {item.campus}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {item.summary}
                    </p>
                  </div>
                  <div className="text-gray-400 mt-1">
                    {isOpen ? (
                      <ChevronUp size={18} />
                    ) : (
                      <ChevronDown size={18} />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-2 border-t border-gray-100 bg-gray-50/60">
                    <ol className="space-y-2.5">
                      {item.steps.map((step, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2.5 text-xs text-gray-700 leading-relaxed"
                        >
                          <span className="w-5 h-5 rounded-full bg-emerald-800 text-white font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                            {index + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
