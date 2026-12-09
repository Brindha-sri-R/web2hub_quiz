import bcrypt from "bcryptjs";
import CompetitionConfig from "./models/CompetitionConfig.js";
import Question from "./models/Question.js";
import User from "./models/User.js";

const DEFAULT_QUESTIONS = [
  // Round 1 Questions
  {
    round: 1,
    category: "Web Engineering",
    question:
      "Which HTTP status code indicates that a client request succeeded and a new resource was created on the server?",
    options: ["200 OK", "201 Created", "204 No Content", "304 Not Modified"],
    correctIndex: 1,
    marks: 1,
    published: true,
  },
  {
    round: 1,
    category: "UI/UX Systems",
    question:
      "What is the minimum WCAG AA contrast ratio recommended for normal body text against its background?",
    options: ["2.5 : 1", "3.0 : 1", "4.5 : 1", "7.0 : 1"],
    correctIndex: 2,
    marks: 1,
    published: true,
  },
  {
    round: 1,
    category: "Performance & SEO",
    question:
      "Which Core Web Vital specifically measures unexpected visual layout shifts during page loading?",
    options: [
      "First Contentful Paint (FCP)",
      "Cumulative Layout Shift (CLS)",
      "Time to First Byte (TTFB)",
      "Total Blocking Time (TBT)",
    ],
    correctIndex: 1,
    marks: 1,
    published: true,
  },
  {
    round: 1,
    category: "React & Frontend",
    question:
      "Why is a stable, unique `key` prop required when rendering dynamic lists in React?",
    options: [
      "To encrypt component props in the DOM",
      "To help React's reconciler track item identity across renders",
      "To apply CSS grid column spans automatically",
      "To trigger a full browser reload on update",
    ],
    correctIndex: 1,
    marks: 1,
    published: true,
  },
  {
    round: 1,
    category: "Cloud & Security",
    question:
      "Which HTTP response header helps prevent Cross-Site Scripting (XSS) by restricting allowed script sources?",
    options: [
      "Content-Security-Policy",
      "Access-Control-Allow-Origin",
      "Cache-Control",
      "X-Powered-By",
    ],
    correctIndex: 0,
    marks: 1,
    published: true,
  },
  // Round 2 Questions
  {
    round: 2,
    category: "Database & MongoDB",
    question:
      "Which MongoDB feature ensures a single student cannot submit more than one attempt per quiz round at the database level?",
    options: [
      "A TTL index on submittedAt",
      "A unique compound index on { user: 1, round: 1 }",
      "A text index on answers",
      "A capped collection",
    ],
    correctIndex: 1,
    marks: 1,
    published: true,
  },
  {
    round: 2,
    category: "Node & Express",
    question:
      "Why should password hashes be excluded when returning user documents from an API?",
    options: [
      "To prevent exposing sensitive credentials even if responses are intercepted",
      "Because JSON.stringify cannot serialize strings",
      "Because MongoDB deletes fields starting with 'p'",
      "To reduce HTTP header size",
    ],
    correctIndex: 0,
    marks: 1,
    published: true,
  },
  {
    round: 2,
    category: "Data Structures",
    question:
      "What is the average time complexity of looking up a key in a Hash Map?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
    correctIndex: 2,
    marks: 1,
    published: true,
  },
];

export async function seedDatabase() {
  // 1. Ensure singleton CompetitionConfig
  const existingConfig = await CompetitionConfig.findOne({ key: "singleton" });
  if (!existingConfig) {
    await CompetitionConfig.create({ key: "singleton" });
  }

  // 2. Seed questions if empty
  const qCount = await Question.countDocuments();
  if (qCount === 0) {
    await Question.insertMany(DEFAULT_QUESTIONS);
    console.log(`Seeded ${DEFAULT_QUESTIONS.length} default quiz questions.`);
  }

  // 3. Seed default Admin account if missing
  const adminEmail = (
    process.env.ADMIN_EMAIL || "admin@web2hub.com"
  ).toLowerCase();
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const adminPass = process.env.ADMIN_PASSWORD || "Admin@Web2Hub2026";
    const passwordHash = await bcrypt.hash(adminPass, 10);
    await User.create({
      fullName: "Web2Hub Competition Admin",
      email: adminEmail,
      phone: "+91 63820 03593",
      college: "Web2Hub Technologies",
      department: "Administration",
      year: "Staff",
      passwordHash,
      role: "admin",
      round2Qualified: true,
    });
    console.log(`Seeded default admin account: ${adminEmail}`);
  }
}
