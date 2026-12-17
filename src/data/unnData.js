export const UNN_DEPARTMENTS = [
  "Computer Science",
  "Electronic Engineering",
  "Mass Communication",
  "Medicine & Surgery",
  "Law",
  "Economics",
  "Social Work",
  "Pharmacy",
  "Dentistry",
];

export const UNN_LEVELS = [
  "100 Level",
  "200 Level",
  "300 Level",
  "400 Level",
  "500 Level",
  "600 Level",
];

export const SAMPLE_COURSES = {
  "Computer Science": [
    { code: "COS 101", title: "Introduction to Computer Science", units: 2 },
    { code: "MTH 111", title: "General Mathematics I", units: 3 },
    {
      code: "PHY 115",
      title: "General Physics for Physical Sciences I",
      units: 2,
    },
    { code: "GSP 101", title: "The Use of English I", units: 2 },
    { code: "GSP 111", title: "The Use of Libary & Study Skills", units: 2 },
  ],
  default: [
    { code: "GSP 101", title: "The Use of English I", units: 2 },
    { code: "GSP 111", title: "The Use of Libary & Study Skills", units: 2 },
    { code: "GSP 201", title: "Social Sciences & Peace Studies", units: 2 },
    { code: "DEP 101", title: "Foundations of Your Discipline", units: 3 },
  ],
};

export const INITIAL_DUES = [
  { id: 1, title: "UNN Consolidated School Fees", amount: 112500, paid: true },
  { id: 2, title: "Faculty Association Dues", amount: 3500, paid: false },
  { id: 3, title: "Departmental Dues & HandBook", amount: 5000, paid: false },
  {
    id: 4,
    title: "SUG & Hostel Maintenanceees Levy",
    amount: 2500,
    paid: false,
  },
];
