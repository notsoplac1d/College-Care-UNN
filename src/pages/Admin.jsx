import { Link } from "react-router-dom";
import {
  Users,
  ShieldCheck,
  AlertTriangle,
  BookOpen,
  ArrowLeft,
} from "lucide-react";

export default function Admin() {
  return (
    <div className="p-5 space-y-5">
      <div className="pt-2 flex items-center justify-between">
        <div>
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
            UNN Management Portal
          </span>
          <h1 className="text-xl font-bold text-gray-900">Campus Overview</h1>
        </div>
        <Link
          to="/dashboard"
          className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-3 py-2 rounded-xl flex items-center gap-1"
        >
          <ArrowLeft size={14} />
          <span>Student View</span>
        </Link>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-emerald-900 text-white p-4 rounded-2xl">
          <Users size={20} className="text-emerald-300 mb-2" />
          <p className="text-2xl font-bold">38,420</p>
          <p className="text-xs text-emerald-200">Verified Students</p>
        </div>

        <div className="bg-white border border-gray-200 p-4 rounded-2xl">
          <BookOpen size={20} className="text-blue-600 mb-2" />
          <p className="text-2xl font-bold text-gray-900">104</p>
          <p className="text-xs text-gray-500">Active Departments</p>
        </div>
      </div>

      {/* Safety & Moderation Queue */}
      <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
            <ShieldCheck size={18} className="text-emerald-700" />
            <span>Trust & Safety Status</span>
          </h2>
          <span className="text-[11px] font-bold bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-full">
            99.8% Safe
          </span>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed">
          All level chat rooms and departmental forums enforce JAMB/Matric
          verification, automated spam filtering, and instant student reporting.
        </p>

        <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl flex items-start gap-2.5">
          <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-amber-900">
              1 Flagged Forum Post
            </p>
            <p className="text-[11px] text-amber-800">
              Unverified accommodation advert in 100L General Chat — auto-hidden
              pending review.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
