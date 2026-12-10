export const WEB2HUB_URL = "https://web2hub.com/";

export const COMPETITION_META = {
  title: "CODEQUEST 2027",
  eventWordmark: "CODEQUEST",
  eventEdition: "2027",
  eventContext: "Web2Hub’s first coding competition",
  foundedText: "Founded in March 2026.",
  tagline: "THE NEXT LINE IS YOURS.",
  storyTagline: "Now, the first challenge begins.",
  subtitle:
    "Web2Hub brings students together to explore technology, challenge their thinking, and put their coding skills to the test.",
  organizer: "Web2Hub Technologies",
  participationType: "Individual Only (No Teams)",
  eventDateDisplay: "Round 1: Jan 3 • Round 2: Jan 10, 2027",
  targetDateISO: "2027-01-03T10:00:00+05:30",
  maxParticipants: 150,
  languages: ["Python", "Java"],
  sessionSchedule: [
    {
      label: "Round 1 — 50 MCQs (Python & Java)",
      time: "Sunday, 3 January 2027",
      status: "Upcoming",
    },
    {
      label: "Round 1 Qualifier Announcement",
      time: "Via Email & WhatsApp",
      status: "Upcoming",
    },
    {
      label: "Round 2 — Debugging Challenge",
      time: "Sunday, 10 January 2027 (Qualifiers Only)",
      status: "Upcoming",
    },
    {
      label: "Final Stage — Championship",
      time: "Format Configurable • Qualifiers Notified via Email & WhatsApp",
      status: "Upcoming",
    },
  ],
};

export const ROUNDS_INFO = [
  {
    id: "round-1",
    badge: "Round 01",
    title: "50 MCQs — Python & Java",
    access: "Open to registered individual participants (max 150 seats)",
    duration: "Sunday, 3 January 2027",
    questionsCount: "50 Multiple-Choice Questions",
    format:
      "Evaluates core Python and Java fundamentals, code output tracing, logical reasoning, and syntax precision.",
    qualification:
      "Top performers meeting the administrator's cutoff advance to Round 2 and are notified via Email & WhatsApp.",
  },
  {
    id: "round-2",
    badge: "Round 02",
    title: "Debugging Challenge",
    access: "Strictly for Round 1 qualified participants",
    duration: "Sunday, 10 January 2027",
    questionsCount: "Code Debugging & Error Resolution",
    format:
      "Identify logical flaws, runtime edge cases, and syntax bugs in Python and Java programs under timed conditions.",
    qualification:
      "Qualified finalists are announced and invited to the Final Stage via Email & WhatsApp.",
  },
  {
    id: "round-3",
    badge: "Final Stage",
    title: "Grand Final Championship",
    access: "Strictly for Round 2 qualified finalists",
    duration: "Final Week (Date & Format Configurable)",
    questionsCount: "Format Confirmed Upon Round 2 Completion",
    format:
      "The culminating stage to determine the Top 3 winners. Exact challenge format remains configurable by Web2Hub until Round 2 concludes.",
    qualification:
      "Finalists receive official schedule and format details directly via Email & WhatsApp.",
  },
];

export const PRIZES_INFO = [
  {
    rank: "First Prize",
    amount: "₹1,000",
    note: "Champion Recognition + Verified Web2Hub Certificate",
  },
  {
    rank: "Second Prize",
    amount: "₹500",
    note: "Runner-Up Recognition + Verified Web2Hub Certificate",
  },
  {
    rank: "Third Prize",
    amount: "₹250",
    note: "Third Place Recognition + Verified Web2Hub Certificate",
  },
];

export const QUIZ_CATEGORIES = [
  {
    title: "Python Programming",
    description: "Data types, comprehensions, OOP, recursion, and output prediction.",
  },
  {
    title: "Java Programming",
    description: "JVM concepts, collections, exception handling, and OOP.",
  },
  {
    title: "Code Debugging",
    description: "Tracing off-by-one errors, null checks, and algorithmic edge cases.",
  },
  {
    title: "Logical Thinking",
    description: "Time complexity, dry-run tracing, and problem-solving speed.",
  },
];

export const HOW_TO_PARTICIPATE = [
  {
    step: "01",
    title: "Claim 1 of 150 Seats",
    description: "Register individually with your college details before the 150-participant cap is reached.",
  },
  {
    step: "02",
    title: "Compete on Jan 3 (Round 1)",
    description: "Answer 50 Python & Java MCQs in the online Preliminary round.",
  },
  {
    step: "03",
    title: "Email & WhatsApp Selection",
    description: "Selected qualifiers receive Round 2 Debugging Challenge invites via Email & WhatsApp.",
  },
  {
    step: "04",
    title: "Final Stage & Prizes",
    description: "Round 2 qualifiers advance to the Final Stage to compete for ₹1,000, ₹500, and ₹250.",
  },
];

export const FAQS = [
  {
    q: "When is Round 1 taking place and how many seats are available?",
    a: "Round 1 (50 MCQs in Python & Java) is scheduled for Sunday, 3 January 2027. Participation is strictly capped at 150 individual participants.",
  },
  {
    q: "Can we participate as a team?",
    a: "No. This competition is strictly individual participation only. Team registrations are not supported.",
  },
  {
    q: "How will I know if I qualify for Round 2 and the Final Stage?",
    a: "Selected participants are announced and contacted directly through Email and WhatsApp, and can also check their qualification status in the Student Portal.",
  },
  {
    q: "What are the prizes for the winners?",
    a: "First Prize is ₹1,000, Second Prize is ₹500, and Third Prize is ₹250, along with verified Web2Hub certificates.",
  },
];

export const HERO_CODE_SNIPPETS = [
  {
    lang: "Python",
    file: "next_line.py",
    code: `def next_line(participant):\n    assert participant.mode == "INDIVIDUAL"\n    return solve(mcqs=50, langs=["Python", "Java"])`,
  },
  {
    lang: "Java",
    file: "ArenaEntry.java",
    code: `public final class ArenaEntry {\n  static final int LIMIT = 150;\n  boolean qualified(int score, int cutoff) {\n    return score >= cutoff;\n  }\n}`,
  },
];

export const JOURNEY_STAGES = [
  {
    step: "01",
    phase: "Round 1 — Preliminary",
    title: "50 MCQs Challenge",
    timing: "Sunday, 3 January 2027",
    description:
      "All registered individual participants (up to 150 seats) tackle 50 timed MCQs across Python and Java.",
  },
  {
    step: "02",
    phase: "Selection & Cutoff",
    title: "Qualification",
    timing: "Email & WhatsApp Notice",
    description:
      "Qualifying scores are evaluated against the administrator's criteria. Selected participants are informed through Email and WhatsApp.",
  },
  {
    step: "03",
    phase: "Round 2 — Practical",
    title: "Debugging Challenge",
    timing: "Sunday, 10 January 2027",
    description:
      "Qualified coders enter a focused debugging round to diagnose and fix broken Python and Java logic.",
  },
  {
    step: "04",
    phase: "Culmination",
    title: "Final Stage",
    timing: "Format Configurable",
    description:
      "Round 2 qualifiers advance to the Final stage. Exact format remains configurable until confirmed and communicated via Email & WhatsApp.",
  },
];
