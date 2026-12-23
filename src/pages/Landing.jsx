import { Link } from "react-router-dom";
import {
  GraduationCap,
  BookOpen,
  MessageSquare,
  Wallet,
  ArrowRight,
} from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col justify-between p-6 bg-gradient-to-b from-emerald-900 via-emerald-800 to-emerald-950 text-white">
      <div className="pt-8">
        <div className="inline-flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full text-xs font-medium mb-6">
          <GraduationCap size={16} className="text-emerald-300" />
          <span>University of Nigeria, Nsukka</span>
        </div>

        <h1 className="text-3xl font-bold leading-tight mb-3">
          College- <span className="text-emerald-300">Care</span>
        </h1>
        <p className="text-emerald-100 text-sm leading-relaxed">
          Your all-in-one campus companion. Track courses, manage school fees,
          connect with your level & department, and navigate Nsukka & Enugu
          campuses effortlessly.
        </p>
      </div>

      <div className="space-y-3 my-8">
        <div className="flex items-start gap-3 bg-white/10 p-3.5 rounded-xl">
          <BookOpen size={20} className="text-emerald-300 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold">Course & Credit Tracker</h3>
            <p className="text-xs text-emerald-100/80">
              Plan your semester registration & calculate credit loads.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 bg-white/10 p-3.5 rounded-xl">
          <MessageSquare
            size={20}
            className="text-emerald-300 shrink-0 mt-0.5"
          />
          <div>
            <h3 className="text-sm font-semibold">
              Level & Departmental Spaces
            </h3>
            <p className="text-xs text-emerald-100/80">
              Live chats, course forums, and verified senior guides.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 bg-white/10 p-3.5 rounded-xl">
          <Wallet size={20} className="text-emerald-300 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold">Student Finance & Dues</h3>
            <p className="text-xs text-emerald-100/80">
              Keep tabs on faculty dues, receipts and monthly budgets.
            </p>
          </div>
        </div>
      </div>

      <div className="pb-4">
        <Link
          to="/onboard"
          className="w-full bg-white text-emerald-900 font-bold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition"
        >
          <span>Get Started as a Lion/Lioness</span>
          <ArrowRight size={18} />
        </Link>

        <p className="text-center text-[11px] text-emerald-200/70 mt-3">
          Built for University/College Students • Fast & Lightweight
        </p>
      </div>
    </div>
  );
}
