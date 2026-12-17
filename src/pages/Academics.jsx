import { useState, useEffect } from "react";
import { SAMPLE_COURSES } from "../data/unnData";
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  AlertCircle,
} from "lucide-react";

export default function Academics({ student }) {
  const storageKey = `unn_courses_${student.department}_${student.level}`;

  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) return JSON.parse(saved);

    const deptList =
      SAMPLE_COURSES[student.department] || SAMPLE_COURSES.default;
    return deptList.map((c, index) => ({
      ...c,
      id: Date.now() + index,
      registered: true,
    }));
  });

  const [newCode, setNewCode] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newUnits, setNewUnits] = useState("2");
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(courses));
  }, [courses, storageKey]);

  const toggleCourse = (id) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === id
          ? { ...course, registered: !course.registered }
          : course,
      ),
    );
  };

  const handleAddCourse = (e) => {
    e.preventDefault();
    if (!newCode.trim() || !newTitle.trim()) return;

    const added = {
      id: Date.now(),
      code: newCode.trim().toUpperCase(),
      title: newTitle.trim(),
      units: Number(newUnits),
      registered: true,
    };

    setCourses((prev) => [...prev, added]);
    setNewCode("");
    setNewTitle("");
    setNewUnits("2");
    setShowAddForm(false);
  };

  const deleteCourse = (id) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const totalUnits = courses
    .filter((c) => c.registered)
    .reduce((sum, c) => sum + c.units, 0);

  const isOverLimit = totalUnits > 24;

  return (
    <div className="p-5 space-y-5">
      {/* Header */}
      <div className="pt-2 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
            {student.level}
          </span>
          <h1 className="text-xl font-bold text-gray-900">
            Course Registration
          </h1>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-emerald-800 text-white text-xs font-semibold px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm active:scale-95 transition"
        >
          <Plus size={16} />
          <span>Add Course</span>
        </button>
      </div>

      {/* Credit Load Summary Card */}
      <div
        className={`p-4 rounded-2xl border ${
          isOverLimit
            ? "bg-red-50 border-red-200 text-red-900"
            : "bg-emerald-900 border-emerald-800 text-white"
        }`}
      >
        <div className="flex justify-between items-center">
          <div>
            <p
              className={`text-xs ${isOverLimit ? "text-red-700" : "text-emerald-200"}`}
            >
              Registered Credit Load
            </p>
            <h2 className="text-2xl font-bold mt-0.5">
              {totalUnits}{" "}
              <span className="text-sm font-normal opacity-80">
                / 24 Max Units
              </span>
            </h2>
          </div>
          <BookOpen
            size={28}
            className={isOverLimit ? "text-red-600" : "text-emerald-300"}
          />
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 bg-black/20 rounded-full mt-3 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              isOverLimit ? "bg-red-600" : "bg-emerald-300"
            }`}
            style={{ width: `${Math.min((totalUnits / 24) * 100, 100)}%` }}
          ></div>
        </div>

        {isOverLimit && (
          <p className="text-xs font-medium text-red-700 mt-2 flex items-center gap-1">
            <AlertCircle size={14} />
            <span>Exceeds standard 24-unit UNN semester limit!</span>
          </p>
        )}
      </div>

      {/* Add Custom Course Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddCourse}
          className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-3"
        >
          <h3 className="text-sm font-bold text-gray-800">
            Add Elective / Carryover
          </h3>
          <div className="grid grid-cols-3 gap-2">
            <input
              type="text"
              required
              placeholder="COS 102"
              value={newCode}
              onChange={(e) => setNewCode(e.target.value)}
              className="col-span-2 text-base px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-700"
            />
            <select
              value={newUnits}
              onChange={(e) => setNewUnits(e.target.value)}
              className="text-base px-2 py-2.5 rounded-xl border border-gray-300 bg-white focus:outline-none focus:border-emerald-700"
            >
              <option value="1">1 Unit</option>
              <option value="2">2 Units</option>
              <option value="3">3 Units</option>
              <option value="4">4 Units</option>
              <option value="6">6 Units</option>
            </select>
          </div>
          <input
            type="text"
            required
            placeholder="Course Title (e.g. Problem Solving)"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="w-full text-base px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-700"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 bg-emerald-800 text-white text-sm font-semibold py-2.5 rounded-xl"
            >
              Save Course
            </button>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2.5 text-sm text-gray-600 bg-gray-100 rounded-xl"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Course Checklist */}
      <div>
        <div className="flex justify-between items-center mb-2.5">
          <h3 className="text-sm font-bold text-gray-800">
            {student.department} Courses
          </h3>
          <span className="text-xs text-gray-500">Tap to toggle</span>
        </div>

        <div className="space-y-2.5">
          {courses.map((course) => (
            <div
              key={course.id}
              onClick={() => toggleCourse(course.id)}
              className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 cursor-pointer transition ${
                course.registered
                  ? "bg-white border-emerald-200 shadow-sm"
                  : "bg-gray-100/70 border-gray-200 opacity-70"
              }`}
            >
              <div className="flex items-start gap-3">
                {course.registered ? (
                  <CheckCircle2
                    size={20}
                    className="text-emerald-700 shrink-0 mt-0.5"
                  />
                ) : (
                  <Circle size={20} className="text-gray-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                      {course.code}
                    </span>
                    <span className="text-xs font-semibold text-gray-500">
                      {course.units} {course.units === 1 ? "Unit" : "Units"}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-gray-900 mt-1">
                    {course.title}
                  </p>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteCourse(course.id);
                }}
                aria-label="Delete course"
                className="p-2 text-gray-400 hover:text-red-600"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
