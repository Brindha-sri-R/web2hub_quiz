export const WEB2HUB_URL = "https://web2hub.com/";

export const COMPETITION_META = {
  title: "Web2Hub Inter-College Quiz Challenge",
  subtitle: "One-Day Individual Online Quiz Session (Two Rounds)",
  organizer: "Web2Hub Technologies",
  participationType: "Individual Only (No Teams)",
  targetDateISO: "2026-12-20T10:00:00+05:30",
  sessionSchedule: [
    { label: "Session Check-In & Verification", time: "Dec 20, 2026 • 09:30 AM IST", status: "Upcoming" },
    { label: "Round 1 — Preliminary Session", time: "Dec 20, 2026 • 10:00 AM – 10:30 AM IST", status: "Upcoming" },
    { label: "Round 1 Marks & Qualifier List", time: "Dec 20, 2026 • 11:15 AM IST", status: "Upcoming" },
    { label: "Round 2 — Final Session", time: "Dec 20, 2026 • 12:00 PM – 12:45 PM IST", status: "Upcoming" },
    { label: "Final Marks & Certificates", time: "Dec 20, 2026 • 01:30 PM IST", status: "Upcoming" },
  ],
};

export const ROUNDS_INFO = [
  {
    id: "round-1",
    badge: "Round 1",
    title: "Preliminary Screening Round",
    access: "Open to all registered & eligible college students",
    duration: "30 Minutes",
    questionsCount: "30 Multiple-Choice Questions",
    format: "Individual online timed assessment across core tech & digital topics",
    qualification:
      "Top scorers meeting the admin-configured cutoff advance to Round 2.",
  },
  {
    id: "round-2",
    badge: "Round 2",
    title: "Grand Final Championship",
    access: "Strictly for Round 1 qualified participants",
    duration: "45 Minutes",
    questionsCount: "40 Advanced Questions",
    format: "High-precision individual round determining final inter-college ranks",
    qualification:
      "Ranked by final score, accuracy percentage, and fastest completion time.",
  },
];

export const QUIZ_CATEGORIES = [
  {
    title: "Web Engineering & JS",
    description: "HTML5, CSS3, modern JavaScript, React & browser architecture.",
  },
  {
    title: "UI/UX & Design Systems",
    description: "Accessibility, visual hierarchy, typography, and usability.",
  },
  {
    title: "Data Structures & Logic",
    description: "Algorithmic thinking, complexity, and problem solving.",
  },
  {
    title: "Cloud, SEO & Security",
    description: "APIs, web performance, deployment pipelines, and web security.",
  },
];

export const RECOGNITION_INFO = [
  {
    title: "Round 1 Marks & Scorecard",
    detail: "Every participant receives a transparent mark breakdown and accuracy score after Round 1.",
    note: "Same-day evaluation",
  },
  {
    title: "Inter-College Leaderboard Rank",
    detail: "Individual rankings across participating colleges based on marks, accuracy, and completion time.",
    note: "Preliminary & Final boards",
  },
  {
    title: "Digital Participation & Merit Certificates",
    detail: "Verified e-certificates issued by Web2Hub Technologies for session participants and Round 2 qualifiers.",
    note: "No cash prizes — merit & learning focused",
  },
];

export const HOW_TO_PARTICIPATE = [
  {
    step: "01",
    title: "Individual Registration",
    description: "Sign up using your college details and valid student email.",
  },
  {
    step: "02",
    title: "Attend Round 1",
    description: "Join the morning Preliminary session and gain marks across core topics.",
  },
  {
    step: "03",
    title: "Qualify for Round 2",
    description: "Meet the admin-configured cutoff marks to unlock the same-day Final round.",
  },
  {
    step: "04",
    title: "View Marks & Certificates",
    description: "Check your final marks, college rank, and download your digital certificate.",
  },
];

export const FAQS = [
  {
    q: "Can we participate as a team?",
    a: "No. This competition is strictly individual participation only. Team registrations are not supported.",
  },
  {
    q: "Who is eligible to register?",
    a: "Any currently enrolled undergraduate or postgraduate student from a recognized college or university can register.",
  },
  {
    q: "How do I qualify for Round 2 (Final)?",
    a: "Only participants who complete Round 1 and meet the qualification criteria configured by the Web2Hub competition administrator are eligible for Round 2.",
  },
  {
    q: "Are there any cash prizes for this quiz?",
    a: "No. This is an educational one-day quiz session focused on testing knowledge, gaining marks, and earning verified participation and merit certificates.",
  },
];

export const SAMPLE_EXAM_QUESTIONS = [
  {
    id: 1,
    category: "Web Engineering",
    question:
      "Which HTTP status code indicates that a client request succeeded and a new resource was created on the server?",
    options: ["200 OK", "201 Created", "204 No Content", "304 Not Modified"],
  },
  {
    id: 2,
    category: "UI/UX Systems",
    question:
      "What is the minimum WCAG AA contrast ratio recommended for normal body text against its background?",
    options: ["2.5 : 1", "3.0 : 1", "4.5 : 1", "7.0 : 1"],
  },
  {
    id: 3,
    category: "Performance & SEO",
    question:
      "Which Core Web Vital specifically measures unexpected visual layout shifts during page loading?",
    options: [
      "First Contentful Paint (FCP)",
      "Cumulative Layout Shift (CLS)",
      "Time to First Byte (TTFB)",
      "Total Blocking Time (TBT)",
    ],
  },
  {
    id: 4,
    category: "React & Frontend",
    question:
      "Why is a stable, unique `key` prop required when rendering dynamic lists in React?",
    options: [
      "To encrypt component props in the DOM",
      "To help React's reconciler track item identity across renders",
      "To apply CSS grid column spans automatically",
      "To trigger a full browser reload on update",
    ],
  },
  {
    id: 5,
    category: "Cloud & Security",
    question:
      "Which HTTP response header helps prevent Cross-Site Scripting (XSS) by restricting allowed script sources?",
    options: [
      "Content-Security-Policy",
      "Access-Control-Allow-Origin",
      "Cache-Control",
      "X-Powered-By",
    ],
  },
];

// Clearly labeled Phase 1 UI Preview Data (Placeholder until backend integration)
export const SAMPLE_PRELIM_LEADERBOARD = [
  {
    id: "p1",
    rank: 1,
    name: "Sample Student A",
    college: "Example Institute of Technology",
    score: 29,
    total: 30,
    accuracy: "96.7%",
    time: "18m 42s",
    status: "Qualified",
  },
  {
    id: "p2",
    rank: 2,
    name: "Sample Student B",
    college: "Sample Engineering College",
    score: 28,
    total: 30,
    accuracy: "93.3%",
    time: "19m 15s",
    status: "Qualified",
  },
  {
    id: "p3",
    rank: 3,
    name: "Sample Student C",
    college: "Demo University of Science",
    score: 27,
    total: 30,
    accuracy: "90.0%",
    time: "20m 04s",
    status: "Qualified",
  },
  {
    id: "p4",
    rank: 4,
    name: "Sample Student D",
    college: "Example Institute of Technology",
    score: 25,
    total: 30,
    accuracy: "83.3%",
    time: "22m 30s",
    status: "Qualified",
  },
  {
    id: "p5",
    rank: 5,
    name: "Sample Student E",
    college: "Demo Arts & Science College",
    score: 19,
    total: 30,
    accuracy: "63.3%",
    time: "25m 10s",
    status: "Not Qualified",
  },
];

export const SAMPLE_FINAL_LEADERBOARD = [
  {
    id: "f1",
    rank: 1,
    name: "Sample Finalist 1",
    college: "Example Institute of Technology",
    score: 38,
    total: 40,
    accuracy: "95.0%",
    time: "31m 20s",
    status: "Published",
  },
  {
    id: "f2",
    rank: 2,
    name: "Sample Finalist 2",
    college: "Sample Engineering College",
    score: 36,
    total: 40,
    accuracy: "90.0%",
    time: "33m 45s",
    status: "Published",
  },
  {
    id: "f3",
    rank: 3,
    name: "Sample Finalist 3",
    college: "Demo University of Science",
    score: 35,
    total: 40,
    accuracy: "87.5%",
    time: "35m 12s",
    status: "Published",
  },
];

export const SAMPLE_ADMIN_COLLEGES = [
  { id: "c1", college: "Example Institute of Technology", registrations: 142, round1Completed: 118, qualified: 46 },
  { id: "c2", college: "Sample Engineering College", registrations: 98, round1Completed: 84, qualified: 31 },
  { id: "c3", college: "Demo University of Science", registrations: 76, round1Completed: 65, qualified: 22 },
  { id: "c4", college: "Demo Arts & Science College", registrations: 54, round1Completed: 41, qualified: 14 },
];
