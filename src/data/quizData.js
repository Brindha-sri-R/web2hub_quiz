export const WEB2HUB_URL = "https://web2hub.com/";

export const QUIZ_TRACKS = [
  {
    id: "all-round",
    title: "Web2Hub Full-Stack Challenge",
    subtitle: "Mixed track across Web, UI/UX, SEO & Cloud",
    badge: "Featured",
    accent: "emerald",
    durationMinutes: 5,
    difficulty: "Intermediate",
    description:
      "The flagship quiz conducted by Web2Hub Technologies. Test your end-to-end digital product instincts from frontend engineering to deployment.",
    questions: [
      {
        id: "fs-1",
        tag: "SEO & Growth",
        question: "What does SEO stand for in modern web development?",
        options: [
          "Somewhat Entertaining Object",
          "Search Engine Optimization",
          "Search Ever Over",
          "Serverless Event Orchestration",
        ],
        correctIndex: 1,
        explanation:
          "Search Engine Optimization (SEO) improves a website's visibility in organic search results through semantic HTML, fast performance, and structured content.",
      },
      {
        id: "fs-2",
        tag: "Web Engineering",
        question:
          "Which Core Web Vital specifically measures visual stability and unexpected layout shifts?",
        options: [
          "First Contentful Paint (FCP)",
          "Time to First Byte (TTFB)",
          "Cumulative Layout Shift (CLS)",
          "Interaction to Next Paint (INP)",
        ],
        correctIndex: 2,
        explanation:
          "Cumulative Layout Shift (CLS) quantifies how much visible elements move unexpectedly during page load—critical for smooth UX and conversion.",
      },
      {
        id: "fs-3",
        tag: "UI/UX Design",
        question:
          "In a design system, why are semantic design tokens (like 'surface-primary') preferred over raw hex values?",
        options: [
          "They make CSS files smaller by 90%",
          "They enable consistent theming (e.g., light/dark mode) and scalable updates",
          "Browsers cannot render hex codes in modern React apps",
          "They automatically generate backend API endpoints",
        ],
        correctIndex: 1,
        explanation:
          "Semantic tokens decouple intent from raw color values, letting engineering and design teams update themes or brand palettes from a single source of truth.",
      },
      {
        id: "fs-4",
        tag: "E-Commerce",
        question:
          "Which practice most effectively reduces cart abandonment on mobile e-commerce storefronts?",
        options: [
          "Requiring full account registration before viewing shipping costs",
          "Offering guest checkout, persistent cart state, and transparent pricing upfront",
          "Adding a 5-step modal survey before the payment screen",
          "Disabling autofill on address and card inputs",
        ],
        correctIndex: 1,
        explanation:
          "Frictionless guest checkout, persistent cart state, and upfront cost transparency directly boost mobile conversion rates.",
      },
      {
        id: "fs-5",
        tag: "Cloud & CI/CD",
        question:
          "What is the primary benefit of an automated CI/CD pipeline for product teams?",
        options: [
          "It eliminates the need to write any tests",
          "It automates building, testing, and zero-downtime deployments on every push",
          "It replaces HTTPS certificates with local self-signed keys",
          "It locks the source code to a single hosting vendor",
        ],
        correctIndex: 1,
        explanation:
          "CI/CD pipelines catch regressions early and ship verified releases reliably without manual server intervention.",
      },
      {
        id: "fs-6",
        tag: "React & Frontend",
        question:
          "Why does React use a 'key' prop when rendering dynamic lists of components?",
        options: [
          "To encrypt component props in the DOM",
          "To help React's reconciler identify which items changed, were added, or removed",
          "To apply CSS grid column spans automatically",
          "To trigger a full page reload on state change",
        ],
        correctIndex: 1,
        explanation:
          "Stable, unique keys allow React to match elements across renders efficiently, preserving component state and avoiding unnecessary DOM mutations.",
      },
    ],
  },
  {
    id: "web-engineering",
    title: "Web & React Engineering",
    subtitle: "Modern frontend, APIs & performance",
    badge: "Engineering",
    accent: "emerald",
    durationMinutes: 4,
    difficulty: "Intermediate",
    description:
      "Deep-dive into React, Next.js, TypeScript-ready patterns, and high-performance web architecture built the Web2Hub way.",
    questions: [
      {
        id: "we-1",
        tag: "React",
        question:
          "Which hook is best suited for memoizing an expensive derived calculation between renders?",
        options: ["useEffect", "useMemo", "useRef", "useLayoutEffect"],
        correctIndex: 1,
        explanation:
          "useMemo caches the result of an expensive computation and only recomputes it when its dependency array changes.",
      },
      {
        id: "we-2",
        tag: "HTTP & APIs",
        question:
          "Which HTTP status code indicates that a request succeeded and a new resource was created?",
        options: ["200 OK", "201 Created", "204 No Content", "304 Not Modified"],
        correctIndex: 1,
        explanation:
          "201 Created signals that the request has been fulfilled and resulted in one or more new resources being created.",
      },
      {
        id: "we-3",
        tag: "Performance",
        question:
          "What does code-splitting with dynamic `import()` achieve in a Vite or React application?",
        options: [
          "Combines all images into a single base64 string",
          "Breaks the bundle into smaller chunks loaded on demand, speeding up initial load",
          "Disables browser caching for JavaScript files",
          "Converts CSS into inline style attributes",
        ],
        correctIndex: 1,
        explanation:
          "Dynamic imports let the bundler split routes or heavy modules into separate chunks fetched only when needed.",
      },
      {
        id: "we-4",
        tag: "Security",
        question:
          "Why should sensitive API secret keys never be placed in client-side React environment variables?",
        options: [
          "Vite cannot read environment variables at all",
          "Client bundles are publicly shipped to the browser and inspectable by anyone",
          "Secret keys slow down CSS animations",
          "Browsers automatically delete variables starting with SECRET_",
        ],
        correctIndex: 1,
        explanation:
          "Anything bundled into frontend JavaScript is visible in DevTools/network payloads; secrets must stay on a secure backend or serverless proxy.",
      },
      {
        id: "we-5",
        tag: "Architecture",
        question:
          "What does 'Zero Vendor Lock-in' mean in software delivery?",
        options: [
          "The app can only run on one proprietary cloud",
          "Full source code, assets, and deployment ownership are handed over cleanly",
          "No third-party open-source packages are allowed",
          "The website has no database",
        ],
        correctIndex: 1,
        explanation:
          "Web2Hub's zero vendor lock-in principle ensures clients receive 100% of their source code, design files, and infrastructure control.",
      },
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX & Product Design",
    subtitle: "Design systems, accessibility & conversion",
    badge: "Design",
    accent: "amber",
    durationMinutes: 4,
    difficulty: "Beginner–Mid",
    description:
      "Evaluate your eye for visual hierarchy, contrast, micro-interactions, and user-centric product flows.",
    questions: [
      {
        id: "ux-1",
        tag: "Accessibility",
        question:
          "What is the minimum WCAG AA contrast ratio recommended for normal-sized body text?",
        options: ["2.0 : 1", "3.0 : 1", "4.5 : 1", "10.0 : 1"],
        correctIndex: 2,
        explanation:
          "WCAG 2.1 Level AA requires at least a 4.5:1 contrast ratio for normal text so content remains legible for users with low vision.",
      },
      {
        id: "ux-2",
        tag: "Interaction Design",
        question:
          "According to Fitts's Law, how do you make primary call-to-action buttons faster to click?",
        options: [
          "Make them smaller and place them in random corners",
          "Give them a generous target size and place them near the user's natural focus area",
          "Hide them inside a hover-only dropdown",
          "Use low-contrast gray text without a border",
        ],
        correctIndex: 1,
        explanation:
          "Fitts's Law states that target acquisition time decreases with larger target size and shorter distance.",
      },
      {
        id: "ux-3",
        tag: "Visual Hierarchy",
        question:
          "Which combination most reliably establishes clear visual hierarchy on a landing page?",
        options: [
          "Using 6 different display fonts in the hero section",
          "Scale contrast, purposeful whitespace, and a single dominant primary CTA",
          "Center-aligning every paragraph of 200+ words",
          "Removing all padding around cards",
        ],
        correctIndex: 1,
        explanation:
          "Strong typographic scale, generous whitespace, and one unmistakable primary action guide users effortlessly.",
      },
      {
        id: "ux-4",
        tag: "Motion UX",
        question:
          "What is the ideal duration range for crisp UI micro-interactions (button states, card hovers, option selects)?",
        options: ["5ms – 10ms", "150ms – 300ms", "1200ms – 2000ms", "4000ms+"],
        correctIndex: 1,
        explanation:
          "Transitions between 150ms and 300ms feel responsive and fluid without making the user wait.",
      },
      {
        id: "ux-5",
        tag: "Prototyping",
        question:
          "Why do modern product studios build interactive prototypes before full engineering?",
        options: [
          "To validate user flows and catch usability friction early at low cost",
          "Because HTML does not support buttons",
          "To avoid using responsive breakpoints",
          "To double the project timeline",
        ],
        correctIndex: 0,
        explanation:
          "Validating flows in high-fidelity prototypes saves engineering cycles and ensures the final product feels intuitive from day one.",
      },
    ],
  },
  {
    id: "seo-ecommerce",
    title: "SEO, E-Commerce & Cloud",
    subtitle: "Growth, storefronts & scalable hosting",
    badge: "Growth & Cloud",
    accent: "blue",
    durationMinutes: 4,
    difficulty: "All Levels",
    description:
      "Master technical SEO, high-converting digital storefronts, and reliable cloud deployment practices.",
    questions: [
      {
        id: "se-1",
        tag: "Technical SEO",
        question:
          "Which HTML element tells search engines the preferred canonical URL when duplicate paths exist?",
        options: [
          '<meta name="viewport">',
          '<link rel="canonical" href="...">',
          '<script type="module">',
          '<base target="_blank">',
        ],
        correctIndex: 1,
        explanation:
          'A rel="canonical" link tag consolidates ranking signals to your primary URL and prevents duplicate content dilution.',
      },
      {
        id: "se-2",
        tag: "Semantic HTML",
        question:
          "How many <h1> headings should a well-structured landing page typically have?",
        options: [
          "Zero — use <div> for everything",
          "One clear primary <h1> describing the main topic",
          "At least ten <h1> tags for keywords",
          "One <h1> inside every button",
        ],
        correctIndex: 1,
        explanation:
          "A single clear <h1> followed by logical <h2>/<h3> sections helps both screen readers and search crawlers understand page structure.",
      },
      {
        id: "se-3",
        tag: "Cloud Hosting",
        question:
          "What is the primary role of a CDN (Content Delivery Network) in web hosting?",
        options: [
          "It writes React components automatically",
          "It caches and serves static assets from edge servers geographically close to users",
          "It replaces your database schema",
          "It blocks mobile browsers from loading CSS",
        ],
        correctIndex: 1,
        explanation:
          "A CDN dramatically lowers latency by delivering assets from the nearest edge node, improving TTFB and global reliability.",
      },
      {
        id: "se-4",
        tag: "E-Commerce",
        question:
          "What does HTTPS / TLS encryption guarantee during an online checkout?",
        options: [
          "Unlimited free cloud storage",
          "Encrypted data in transit between the user's browser and the server",
          "Automatic 50% discount codes",
          "Zero JavaScript execution",
        ],
        correctIndex: 1,
        explanation:
          "TLS/HTTPS protects sensitive customer data, payment tokens, and session cookies from interception or tampering.",
      },
      {
        id: "se-5",
        tag: "Uptime & Ops",
        question:
          "Roughly how much downtime per year does '99.9% uptime' (three nines) allow?",
        options: [
          "About 30 days",
          "About 8 hours and 45 minutes",
          "About 5 seconds",
          "About 72 hours",
        ],
        correctIndex: 1,
        explanation:
          "99.9% availability over a 365-day year equates to ~8.76 hours of total downtime—standard for reliable production web apps.",
      },
    ],
  },
];

export const INITIAL_LEADERBOARD = [
  { name: "Aarav Mehta", track: "Web2Hub Full-Stack Challenge", score: 100, streak: 6, date: "Today" },
  { name: "Diya Sharma", track: "UI/UX & Product Design", score: 100, streak: 5, date: "Today" },
  { name: "Rohan Nair", track: "Web & React Engineering", score: 80, streak: 4, date: "Yesterday" },
  { name: "Sneha Iyer", track: "SEO, E-Commerce & Cloud", score: 80, streak: 3, date: "Yesterday" },
];

export const HERO_PREVIEW_QUESTION = {
  question: "What makes a Web2Hub digital product stand out?",
  options: [
    { key: "A", label: "Direct engineer access & clean code", correct: true },
    { key: "B", label: "Bloated off-the-shelf templates", correct: false },
    { key: "C", label: "Vendor lock-in & hidden fees", correct: false },
    { key: "D", label: "Slow, unoptimized page loads", correct: false },
  ],
};
