import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { UNN_DEPARTMENTS, UNN_LEVELS } from "../data/unnData";

export default function Onboard({ setStudent }) {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [regNo, setRegNo] = useState("");
  const [department, setDepartment] = useState(UNN_DEPARTMENTS[0]);
  const [level, setLevel] = useState(UNN_LEVELS[0]);
  const [campus, setCampus] = useState("Nsukka Campus");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    if (!supabase) {
      setErrorMsg(
        "Supabase connection missing. Check your .env configuration.",
      );
      setLoading(false);
      return;
    }

    try {
      if (isLogin) {
        const { data: authData, error: authError } =
          await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });
        if (authError) throw authError;

        const { data: profile, error: profError } = await supabase
          .from("student_profiles")
          .select("*")
          .eq("id", authData.user.id)
          .single();

        if (profError) throw profError;

        setStudent({
          id: profile.id,
          email: profile.email,
          name: profile.name,
          regNo: profile.reg_no,
          department: profile.department,
          level: profile.level,
          campus: profile.campus,
        });
        navigate("/dashboard");
      } else {
        const { data: authData, error: signUpError } =
          await supabase.auth.signUp({
            email: email.trim(),
            password,
          });
        if (signUpError) throw signUpError;

        const userId = authData.user?.id;
        if (!userId) throw new Error("Unable to create account. Try again.");

        const newProfile = {
          id: userId,
          email: email.trim(),
          name: name.trim(),
          reg_no: regNo.trim().toUpperCase(),
          department,
          level,
          campus,
        };

        const { error: insertError } = await supabase
          .from("student_profiles")
          .insert([newProfile]);

        if (insertError) throw insertError;

        setStudent({
          id: userId,
          email: newProfile.email,
          name: newProfile.name,
          regNo: newProfile.reg_no,
          department: newProfile.department,
          level: newProfile.level,
          campus: newProfile.campus,
        });
        navigate("/dashboard");
      }
    } catch (err) {
      setErrorMsg(
        err.message || "Authentication failed. Please check your details.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6 flex flex-col justify-center bg-gray-50">
      <div className="mb-5">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          UNN Student Verification
        </span>
        <h1 className="text-2xl font-bold text-gray-900 mt-1">
          {isLogin ? "Welcome Back, Lion" : "Create Student Account"}
        </h1>
        <p className="text-xs text-gray-500 mt-1">
          {isLogin
            ? "Sign in with your student email to sync your courses and spaces."
            : "Verify your department & level to join your official UNN rooms."}
        </p>
      </div>

      {/* Mode Toggle */}
      <div className="grid grid-cols-2 bg-gray-200/80 p-1 rounded-2xl mb-4">
        <button
          type="button"
          onClick={() => {
            setIsLogin(false);
            setErrorMsg("");
          }}
          className={`py-2 text-xs font-bold rounded-xl transition ${
            !isLogin ? "bg-white text-emerald-900 shadow-sm" : "text-gray-600"
          }`}
        >
          New Student
        </button>
        <button
          type="button"
          onClick={() => {
            setIsLogin(true);
            setErrorMsg("");
          }}
          className={`py-2 text-xs font-bold rounded-xl transition ${
            isLogin ? "bg-white text-emerald-900 shadow-sm" : "text-gray-600"
          }`}
        >
          Sign In
        </button>
      </div>

      {errorMsg && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-xl mb-4">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {!isLogin && (
          <>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Chinedu Okafor"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-base px-4 py-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-700"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                JAMB / UNN Matric Number
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 2026/248910"
                value={regNo}
                onChange={(e) => setRegNo(e.target.value)}
                className="w-full text-base px-4 py-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-700"
              />
            </div>
          </>
        )}

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            required
            placeholder="student@unn.edu.ng or personal email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full text-base px-4 py-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-700"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            required
            minLength={6}
            placeholder="At least 6 characters"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full text-base px-4 py-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-700"
          />
        </div>

        {!isLogin && (
          <>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full text-base px-4 py-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-700"
              >
                {UNN_DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Level
                </label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full text-base px-3 py-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-700"
                >
                  {UNN_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Campus
                </label>
                <select
                  value={campus}
                  onChange={(e) => setCampus(e.target.value)}
                  className="w-full text-base px-3 py-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-700"
                >
                  <option value="Nsukka Campus">Nsukka</option>
                  <option value="Enugu Campus (UNEC)">UNEC</option>
                </select>
              </div>
            </div>
          </>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl shadow-md mt-2 active:scale-95 transition"
        >
          {loading
            ? "Verifying..."
            : isLogin
              ? "Sign In to Hub"
              : "Create Account & Enter"}
        </button>
      </form>
    </div>
  );
}
