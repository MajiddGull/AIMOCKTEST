export type SubjectStat = {
  subject: string;
  score: number;
  colorClass: string;
};

export type TestStat = {
  label: string;
  value: string;
  trend: string;
  helper: string;
};

export type TestPaper = {
  year: number;
  papers: {
    id: string;
    title: string;
    questions: number;
    duration: string;
    difficulty: "Easy" | "Moderate" | "Advanced";
  }[];
};

export type UserProfile = {
  name: string;
  track: "JEE" | "NEET";
  targetYear: number;
  streakDays: number;
  timezone: string;
  dailyStudyGoal: string;
  preferredSession: string;
  weakAreas: string[];
  strengths: string[];
};

export type TestQuestion = {
  id: number;
  subject: "Physics" | "Chemistry" | "Math";
  question: string;
  options: [string, string, string, string];
  correctAnswer: string;
};

export const dashboardStats: TestStat[] = [
  {
    label: "Overall Accuracy",
    value: "82.4%",
    trend: "+4.2%",
    helper: "vs last 7 mocks",
  },
  {
    label: "Avg Time / Test",
    value: "2h 12m",
    trend: "-8m",
    helper: "faster than last month",
  },
  {
    label: "Mocks Completed",
    value: "34",
    trend: "+6",
    helper: "this quarter",
  },
  {
    label: "Rank Predictor",
    value: "Top 11%",
    trend: "+2 tiers",
    helper: "if consistency holds",
  },
];

export const weakSubjectStats: SubjectStat[] = [
  { subject: "Organic Chemistry", score: 58, colorClass: "bg-rose-400" },
  { subject: "Modern Physics", score: 64, colorClass: "bg-amber-400" },
  { subject: "Human Physiology", score: 69, colorClass: "bg-cyan-400" },
  { subject: "Coordinate Geometry", score: 72, colorClass: "bg-emerald-400" },
];

export const weeklyProgress = [
  { day: "Mon", value: 72 },
  { day: "Tue", value: 84 },
  { day: "Wed", value: 79 },
  { day: "Thu", value: 88 },
  { day: "Fri", value: 81 },
  { day: "Sat", value: 91 },
  { day: "Sun", value: 86 },
];

export const testsByStream: Record<"JEE" | "NEET", TestPaper[]> = {
  JEE: [
    {
      year: 2025,
      papers: [
        {
          id: "jee-2025-main-shift-1",
          title: "JEE Main Shift 1",
          questions: 90,
          duration: "3h",
          difficulty: "Moderate",
        },
        {
          id: "jee-2025-main-shift-2",
          title: "JEE Main Shift 2",
          questions: 90,
          duration: "3h",
          difficulty: "Advanced",
        },
      ],
    },
    {
      year: 2024,
      papers: [
        {
          id: "jee-2024-main-shift-1",
          title: "JEE Main Shift 1",
          questions: 90,
          duration: "3h",
          difficulty: "Moderate",
        },
        {
          id: "jee-2024-main-shift-2",
          title: "JEE Main Shift 2",
          questions: 90,
          duration: "3h",
          difficulty: "Moderate",
        },
      ],
    },
    {
      year: 2023,
      papers: [
        {
          id: "jee-2023-main-paper-a",
          title: "JEE Main Paper A",
          questions: 90,
          duration: "3h",
          difficulty: "Advanced",
        },
      ],
    },
  ],
  NEET: [
    {
      year: 2025,
      papers: [
        {
          id: "neet-2025-paper-1",
          title: "NEET Official Paper",
          questions: 200,
          duration: "3h 20m",
          difficulty: "Moderate",
        },
      ],
    },
    {
      year: 2024,
      papers: [
        {
          id: "neet-2024-paper-1",
          title: "NEET Official Paper",
          questions: 200,
          duration: "3h 20m",
          difficulty: "Moderate",
        },
      ],
    },
    {
      year: 2023,
      papers: [
        {
          id: "neet-2023-paper-1",
          title: "NEET Official Paper",
          questions: 200,
          duration: "3h 20m",
          difficulty: "Easy",
        },
      ],
    },
  ],
};

export const userProfile: UserProfile = {
  name: "Aarav Sharma",
  track: "JEE",
  targetYear: 2027,
  streakDays: 41,
  timezone: "Asia/Kolkata",
  dailyStudyGoal: "5h 30m",
  preferredSession: "Early Morning + Evening Revision",
  weakAreas: ["Thermodynamics", "Organic Reaction Mechanisms", "Plant Physiology"],
  strengths: ["Physical Chemistry", "Algebra", "Cell Biology"],
};

export const testEngineQuestions: TestQuestion[] = [
  {
    id: 1,
    subject: "Physics",
    question: "A particle starts from rest and moves with uniform acceleration. Which quantity remains constant?",
    options: ["Velocity", "Acceleration", "Displacement", "Momentum"],
    correctAnswer: "Acceleration",
  },
  {
    id: 2,
    subject: "Chemistry",
    question: "Which of the following has the highest electronegativity?",
    options: ["Sodium", "Carbon", "Oxygen", "Fluorine"],
    correctAnswer: "Fluorine",
  },
  {
    id: 3,
    subject: "Math",
    question: "If f(x) = x^2, what is the derivative at x = 3?",
    options: ["3", "6", "9", "12"],
    correctAnswer: "6",
  },
];
