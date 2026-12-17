import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UNN_DEPARTMENTS, UNN_LEVELS } from "../data/unnData";

export default function Onboard({ setStudent }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [regNo, setRegNo] = useState("");
  const [department, setDepartment] = useState(UNN_DEPARTMENTS[0]);
  const [level, setLevel] = useState(UNN_LEVELS[0]);
  const [campus, setCampus] = useState("Nsukka Campus");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setStudent({
      name: name.trim(),
      regNo: regNo.trim() || "2026/UNN/NEW",
      department,
      level,
      campus,
    });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen p-6 flex flex-col justify-center bg-gray-50">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          Student Setup
        </span>
        <h1 className="text-2xl font-bold text-gray-900 mt-1">
          Personalize Your Portal
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          We’ll tailor your courses, chat rooms, and campus guide to your exact
          level and department.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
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
            className="w-full text-base px-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-700"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            JAMB / UNN Reg Number
          </label>
          <input
            type="text"
            placeholder="e.g. 2026/248910"
            value={regNo}
            onChange={(e) => setRegNo(e.target.value)}
            className="w-full text-base px-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-700"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">
            Department
          </label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full text-base px-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-700"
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
              className="w-full text-base px-3 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-700"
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
              className="w-full text-base px-3 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-700"
            >
              <option value="Nsukka Campus">Nsukka</option>
              <option value="Enugu Campus (UNEC)">UNEC</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-semibold py-3.5 rounded-xl shadow-md mt-4 active:scale-95 transition"
        >
          Enter My Student Hub
        </button>
      </form>
    </div>
  );
}
