import { useState, useEffect } from "react";
import { INITIAL_DUES } from "../data/unnData";
import {
  Wallet,
  CheckCircle2,
  Circle,
  Plus,
  TrendingDown,
  Receipt,
} from "lucide-react";

export default function Finance({ student }) {
  const duesKey = `unn_dues_${student.regNo}`;
  const expensesKey = `unn_expenses_${student.regNo}`;

  const [dues, setDues] = useState(() => {
    const saved = localStorage.getItem(duesKey);
    return saved ? JSON.parse(saved) : INITIAL_DUES;
  });

  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem(expensesKey);
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: "GSP 101 & 111 Workbooks",
            amount: 4500,
            date: "Today",
          },
          {
            id: 2,
            title: "Shuttle & Lunch at SUB",
            amount: 1800,
            date: "Yesterday",
          },
        ];
  });

  const [monthlyBudget, setMonthlyBudget] = useState(35000);
  const [itemTitle, setItemTitle] = useState("");
  const [itemAmount, setItemAmount] = useState("");
  const [showAddExpense, setShowAddExpense] = useState(false);

  useEffect(() => {
    localStorage.setItem(duesKey, JSON.stringify(dues));
  }, [dues, duesKey]);

  useEffect(() => {
    localStorage.setItem(expensesKey, JSON.stringify(expenses));
  }, [expenses, expensesKey]);

  const toggleDue = (id) => {
    setDues((prev) =>
      prev.map((due) => (due.id === id ? { ...due, paid: !due.paid } : due)),
    );
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!itemTitle.trim() || !itemAmount) return;

    setExpenses((prev) => [
      {
        id: Date.now(),
        title: itemTitle.trim(),
        amount: Number(itemAmount),
        date: "Just now",
      },
      ...prev,
    ]);
    setItemTitle("");
    setItemAmount("");
    setShowAddExpense(false);
  };

  const pendingDuesTotal = dues
    .filter((d) => !d.paid)
    .reduce((sum, d) => sum + d.amount, 0);

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remainingBudget = Math.max(monthlyBudget - totalSpent, 0);

  return (
    <div className="p-5 space-y-5">
      {/* Header */}
      <div className="pt-2 flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold text-emerald-700 uppercase tracking-wider">
            Student Wallet
          </span>
          <h1 className="text-xl font-bold text-gray-900">Fees & Budget</h1>
        </div>
        <button
          onClick={() => setShowAddExpense(!showAddExpense)}
          className="bg-emerald-800 text-white text-xs font-semibold px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm active:scale-95 transition"
        >
          <Plus size={16} />
          <span>Log Expense</span>
        </button>
      </div>

      {/* Budget Overview Card */}
      <div className="bg-emerald-900 text-white p-5 rounded-2xl shadow-md">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-xs text-emerald-200">
              Remaining Monthly Allowance
            </p>
            <h2 className="text-2xl font-bold mt-1">
              ₦{remainingBudget.toLocaleString()}
            </h2>
          </div>
          <Wallet size={26} className="text-emerald-300" />
        </div>

        <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/15 text-xs">
          <div>
            <p className="text-emerald-200">Personal Spent</p>
            <p className="text-sm font-bold">₦{totalSpent.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-emerald-200">Unpaid School Dues</p>
            <p className="text-sm font-bold text-amber-300">
              ₦{pendingDuesTotal.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Log Expense Form */}
      {showAddExpense && (
        <form
          onSubmit={handleAddExpense}
          className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-3"
        >
          <h3 className="text-sm font-bold text-gray-800">
            Record Daily Spending
          </h3>
          <input
            type="text"
            required
            placeholder="What did you buy? (e.g. Data bundle, Textbook)"
            value={itemTitle}
            onChange={(e) => setItemTitle(e.target.value)}
            className="w-full text-base px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-700"
          />
          <input
            type="number"
            required
            placeholder="Amount in Naira (e.g. 2500)"
            value={itemAmount}
            onChange={(e) => setItemAmount(e.target.value)}
            className="w-full text-base px-3 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:border-emerald-700"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 bg-emerald-800 text-white text-xs font-bold py-2.5 rounded-xl"
            >
              Save Expense
            </button>
            <button
              type="button"
              onClick={() => setShowAddExpense(false)}
              className="px-4 py-2.5 text-xs text-gray-600 bg-gray-100 rounded-xl"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Official UNN & Departmental Dues Checklist */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h3 className="text-sm font-bold text-gray-800 flex items-center gap-1.5">
            <Receipt size={16} className="text-emerald-700" />
            <span>UNN & Departmental Dues</span>
          </h3>
          <span className="text-[11px] text-gray-500">Tap to mark paid</span>
        </div>

        <div className="space-y-2.5">
          {dues.map((due) => (
            <div
              key={due.id}
              onClick={() => toggleDue(due.id)}
              className={`p-3.5 rounded-2xl border flex items-center justify-between cursor-pointer transition ${
                due.paid
                  ? "bg-white border-emerald-200"
                  : "bg-amber-50/50 border-amber-200"
              }`}
            >
              <div className="flex items-center gap-3">
                {due.paid ? (
                  <CheckCircle2
                    size={20}
                    className="text-emerald-700 shrink-0"
                  />
                ) : (
                  <Circle size={20} className="text-amber-600 shrink-0" />
                )}
                <div>
                  <p className="text-xs font-bold text-gray-900">{due.title}</p>
                  <p className="text-[11px] text-gray-500">
                    {due.paid ? "Receipt Verified" : "Pending Payment"}
                  </p>
                </div>
              </div>
              <span
                className={`text-xs font-bold ${
                  due.paid ? "text-emerald-800" : "text-amber-700"
                }`}
              >
                ₦{due.amount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Personal Expenses */}
      <div>
        <h3 className="text-sm font-bold text-gray-800 mb-2.5 flex items-center gap-1.5">
          <TrendingDown size={16} className="text-gray-600" />
          <span>Recent Spending</span>
        </h3>
        <div className="space-y-2">
          {expenses.map((exp) => (
            <div
              key={exp.id}
              className="bg-white p-3 rounded-xl border border-gray-200 flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-gray-900">
                  {exp.title}
                </p>
                <p className="text-[10px] text-gray-400">{exp.date}</p>
              </div>
              <span className="text-xs font-bold text-red-600">
                -₦{exp.amount.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
