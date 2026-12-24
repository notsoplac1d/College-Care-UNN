export const UNN_DEPARTMENTS = [
  "Computer Science",
  "Electronic Engineering",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Mass Communication",
  "Medicine & Surgery",
  "Nursing Sciences",
  "Pharmacy",
  "Law",
  "Economics",
  "Accountancy",
  "Banking & Finance",
  "Biochemistry",
  "Microbiology",
  "Political Science",
  "English & Literary Studies",
  "Architecture",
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
  "Computer Science": {
    "100 Level": [
      { code: "COS 101", title: "Introduction to Computer Science", units: 2 },
      { code: "COS 102", title: "Introduction to Problem Solving", units: 2 },
      {
        code: "MTH 111",
        title: "General Mathematics I (Algebra & Trig)",
        units: 3,
      },
      { code: "MTH 121", title: "General Mathematics II (Calculus)", units: 3 },
      {
        code: "PHY 115",
        title: "General Physics for Physical Sciences I",
        units: 2,
      },
      { code: "GSP 101", title: "The Use of English I", units: 2 },
      { code: "GSP 111", title: "The Use of Library & Study Skills", units: 2 },
    ],
    "200 Level": [
      {
        code: "COS 201",
        title: "Computer Programming I (C++ / Java)",
        units: 3,
      },
      { code: "COS 251", title: "Assembly Language Programming", units: 2 },
      { code: "MTH 211", title: "Set Theory & Abstract Algebra", units: 3 },
      { code: "STA 205", title: "Statistics for Physical Sciences", units: 2 },
      { code: "GSP 201", title: "Social Sciences & Peace Studies", units: 2 },
      { code: "GSP 207", title: "Humanities & African Culture", units: 2 },
    ],
    "300 Level": [
      { code: "COS 301", title: "Data Structures & Algorithms", units: 3 },
      { code: "COS 311", title: "Numerical Methods I", units: 3 },
      { code: "COS 331", title: "Operating Systems I", units: 3 },
      {
        code: "COS 341",
        title: "Computer Architecture & Organization",
        units: 3,
      },
      { code: "CED 341", title: "Introduction to Entrepreneurship", units: 2 },
    ],
    "400 Level": [
      {
        code: "COS 401",
        title: "Organization of Programming Languages",
        units: 3,
      },
      { code: "COS 411", title: "Software Engineering", units: 3 },
      { code: "COS 451", title: "Artificial Intelligence", units: 3 },
      { code: "COS 461", title: "Computer Networks & Data Comm", units: 3 },
      { code: "COS 499", title: "Final Year Research Project", units: 6 },
    ],
  },

  "Electronic Engineering": {
    "100 Level": [
      { code: "ENGR 101", title: "Introduction to Engineering", units: 1 },
      { code: "MTH 111", title: "General Mathematics I", units: 3 },
      { code: "MTH 121", title: "General Mathematics II", units: 3 },
      { code: "PHY 115", title: "General Physics I", units: 2 },
      { code: "CHM 101", title: "Basic Principles of Chemistry I", units: 2 },
      { code: "GSP 101", title: "The Use of English I", units: 2 },
      { code: "GSP 111", title: "The Use of Library & Study Skills", units: 2 },
    ],
    "200 Level": [
      { code: "ECE 211", title: "Circuit Theory I", units: 3 },
      { code: "ENGR 201", title: "Engineering Drawing I", units: 2 },
      { code: "ENGR 211", title: "Strength of Materials", units: 2 },
      { code: "MTH 207", title: "Engineering Mathematics I", units: 3 },
      { code: "GSP 201", title: "Social Sciences & Peace Studies", units: 2 },
    ],
    "300 Level": [
      { code: "ECE 311", title: "Analogue Electronic Circuits", units: 3 },
      { code: "ECE 321", title: "Digital Logic Design", units: 3 },
      { code: "ECE 331", title: "Electromagnetic Fields & Waves", units: 3 },
      { code: "CED 341", title: "Introduction to Entrepreneurship", units: 2 },
    ],
    "400 Level": [
      {
        code: "ECE 411",
        title: "Microprocessor Systems & Interfacing",
        units: 3,
      },
      { code: "ECE 441", title: "Control Systems Engineering", units: 3 },
      { code: "ECE 491", title: "Industrial Training (SIWES)", units: 6 },
    ],
    "500 Level": [
      { code: "ECE 511", title: "Digital Signal Processing", units: 3 },
      { code: "ECE 531", title: "Telecommunication Engineering", units: 3 },
      { code: "ECE 599", title: "Final Year Engineering Project", units: 6 },
    ],
  },

  "Mass Communication": {
    "100 Level": [
      {
        code: "MAC 101",
        title: "Introduction to Mass Communication",
        units: 2,
      },
      { code: "MAC 111", title: "History of Nigerian Mass Media", units: 2 },
      { code: "MAC 121", title: "Writing for the Mass Media", units: 2 },
      { code: "GSP 101", title: "The Use of English I", units: 2 },
      { code: "GSP 111", title: "The Use of Library & Study Skills", units: 2 },
    ],
    "200 Level": [
      { code: "MAC 201", title: "News Writing & Reporting", units: 3 },
      { code: "MAC 211", title: "Foundations of Broadcasting", units: 2 },
      { code: "MAC 231", title: "Principles of Public Relations", units: 2 },
      { code: "GSP 201", title: "Social Sciences & Peace Studies", units: 2 },
    ],
  },

  "Medicine & Surgery": {
    "100 Level": [
      { code: "BIO 151", title: "General Biology I", units: 3 },
      { code: "CHM 101", title: "Basic Principles of Chemistry I", units: 2 },
      { code: "PHY 111", title: "General Physics for Life Sciences", units: 2 },
      { code: "GSP 101", title: "The Use of English I", units: 2 },
      { code: "GSP 111", title: "The Use of Library & Study Skills", units: 2 },
    ],
    "200 Level": [
      {
        code: "ANA 211",
        title: "Gross Anatomy of Upper & Lower Limbs",
        units: 4,
      },
      { code: "PHS 211", title: "Introductory & Blood Physiology", units: 3 },
      { code: "BCM 211", title: "Chemistry of Biomolecules", units: 3 },
    ],
  },

  Law: {
    "100 Level": [
      { code: "LAW 101", title: "Legal Methods I", units: 3 },
      { code: "LAW 111", title: "Nigerian Legal System I", units: 3 },
      { code: "GSP 101", title: "The Use of English I", units: 2 },
      { code: "GSP 111", title: "The Use of Library & Study Skills", units: 2 },
    ],
    "200 Level": [
      { code: "LAW 201", title: "Constitutional Law I", units: 4 },
      { code: "LAW 211", title: "Law of Contract I", units: 4 },
      { code: "GSP 201", title: "Social Sciences & Peace Studies", units: 2 },
    ],
  },

  default: {
    "100 Level": [
      { code: "GSP 101", title: "The Use of English I", units: 2 },
      { code: "GSP 102", title: "The Use of English II", units: 2 },
      { code: "GSP 111", title: "The Use of Library & Study Skills", units: 2 },
      { code: "DEP 101", title: "Foundations of Your Discipline I", units: 3 },
      { code: "DEP 102", title: "Foundations of Your Discipline II", units: 3 },
    ],
    "200 Level": [
      { code: "GSP 201", title: "Social Sciences & Peace Studies", units: 2 },
      { code: "GSP 207", title: "Humanities & African Culture", units: 2 },
      { code: "DEP 201", title: "Intermediate Core Theory I", units: 3 },
      { code: "DEP 203", title: "Research Methodology I", units: 2 },
    ],
    "300 Level": [
      { code: "CED 341", title: "Introduction to Entrepreneurship", units: 2 },
      { code: "CED 342", title: "Business Development & Management", units: 2 },
      { code: "DEP 301", title: "Advanced Departmental Core I", units: 3 },
      { code: "DEP 305", title: "Seminar & Field Studies", units: 3 },
    ],
    defaultLevel: [
      { code: "DEP 401", title: "Specialized Core Seminar", units: 3 },
      { code: "DEP 411", title: "Applied Practice & Policy", units: 3 },
      {
        code: "DEP 499",
        title: "Final Year Research Project / Thesis",
        units: 6,
      },
    ],
  },
};

export function getCoursesForStudent(department, level) {
  const deptObj = SAMPLE_COURSES[department] || SAMPLE_COURSES.default;
  return (
    deptObj[level] ||
    SAMPLE_COURSES.default[level] ||
    SAMPLE_COURSES.default.defaultLevel
  );
}

export const INITIAL_DUES = [
  { id: 1, title: "UNN Consolidated School Fees", amount: 112500, paid: true },
  { id: 2, title: "Faculty Association Dues", amount: 3500, paid: false },
  { id: 3, title: "Departmental Dues & Handbook", amount: 5000, paid: false },
  { id: 4, title: "SUG & Hostel Maintenance Levy", amount: 2500, paid: false },
];
