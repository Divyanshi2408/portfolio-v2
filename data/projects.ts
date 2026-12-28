export type Project = {
  title: string; short: string; description: string; points?: string[];
  stack: string[]; features: string[];
  role?: string; // what YOU built, e.g. "Built the payment and exam modules". Hidden while empty.
  note?: string; // e.g. "Client project, code is private". Hidden while empty.
  image?: string; live?: string; github?: string; // add real ones only, e.g. image: "/images/catmock.png"
};
const s = (v: string) => v.split(", ");
const next = "Next.js, React.js, TypeScript";

export const featured: Project[] = [
  { short: "CATMock", live: "https://www.catmock.com/", image: "/images/catmock.png",title: "CATMock: MBA entrance exam preparation",
    description: "A full-scale examination preparation platform for CAT, NMAT, and SNAP with 25,000+ registered students.",
    points: ["Timed mock exams with section locking and adaptive question serving", "Result analytics, percentile estimation and a college predictor", "Redis caching, single sign-on, OTP verification and rate limiting"],
    stack: s(`${next}, Node.js, Express.js, MySQL, PostgreSQL, Sequelize, Drizzle ORM, Redis, Redux Toolkit, AWS S3, Cashfree`),
    features: ["Mock examinations and previous-year questions", "Section-wise timers and locked section navigation", "Adaptive question serving", "Bookmarking and result analytics", "Percentile estimation and college predictor", "Redis caching", "JWT authentication and single sign-on", "OTP verification and rate limiting"] },
  { short: "CRM + LMS", note: "Internal project, no public link.", image: "/images/ims.png", title: "Education CRM and Learning Management System",
    description: "A multi-branch education management platform combining CRM, admissions, enrollment, and LMS functionality.",
    points: ["Access control for six user roles, with data scoped by branch", "One flow from lead to admission, enrollment and batch learning", "Timed scholarship exams, an AI quiz generator and notifications"],
    stack: s(`${next}, PostgreSQL, Drizzle ORM, NextAuth, TanStack Query, AWS S3, Pusher, Sentry`),
    features: ["Lead and admission management", "Role-based access control for six user roles", "Branch-level data scoping", "Batch-based learning management", "Timed scholarship examinations", "AI trainer and quiz generator", "Leaderboards, certificates, and notifications", "Attendance management"] },
  { short: "Dua Care", note: "Internal project, no public link.", image: "/images/duacare.png",title: "Dua Care: healthcare CRM and resident management",
    description: "A healthcare management platform for care homes, covering resident admissions and operational workflows.",
    points: ["Resident lifecycle from admission and KYC to room allocation and discharge", "Payments and recurring billing with Razorpay", "Medical records, pharmacy, digital consent and audit logs"],
    stack: s(`${next}, PostgreSQL, Drizzle ORM, NextAuth, Razorpay, AWS S3, Zod`),
    features: ["Resident admission and discharge lifecycle", "KYC and room allocation", "Payment integration and recurring billing", "Resident medical evaluations", "Medication, vitals, and diet plans", "Pharmacy and staff management", "Digital consent and audit logs"] },
  { short: "BCW", live: "https://evaluation.bpscconceptwallah.com/", image: "/images/bcw.png", title: "BCW: online writing practice and evaluation",
    description: "An answer-writing and evaluation platform serving 1,000+ students.",
    points: ["Handwritten answer PDF uploads with secure file handling", "Evaluator assignment and reviewer verification workflow", "Streak tracking, dashboards and role-based permissions"],
    stack: s(`${next}, PostgreSQL, Drizzle ORM, NextAuth, AWS S3, Nodemailer, Zod`),
    features: ["Daily questions and course enrollment", "Handwritten answer PDF uploads", "Evaluator assignment workflows", "Reviewer verification", "Streak tracking and evaluator dashboards", "Secure file handling and role-based permissions"] },
  { short: "Agrit", note: "Internal project, no public link.", image: "/images/agrit.png", title: "Agrit: agriculture and farmer community",
    description: "An agriculture platform connecting farmers and traders through marketplace and community features.",
    points: ["Separate panels for super admins, managers and vendors", "B2B marketplace and community posts in English and Hindi", "MIS dashboards with Excel export"],
    stack: s(`${next}, TanStack Query, NextAuth, Axios, Tailwind CSS, Recharts`),
    features: ["Super admin, manager, and vendor panels", "Farmer and crop management", "B2B marketplace", "Community posts in English and Hindi", "MIS dashboards", "Excel export", "Secure authentication and file uploads"] },
];

export const other: Project[] = [
  { short: "BSP", live: "https://www.bspconsult.com/", image: "/images/bsp.png", title: "BSP Consult website revamp",
    description: "Redesigned the website with reusable responsive components, improving layout consistency and mobile experience.",
    stack: s("React.js, JavaScript, Tailwind CSS"), features: [] },
  { short: "TLDP", live: "https://thelivedesignproject.com/", image: "/images/tldp.png", title: "The Live Design Project",
    description: "An interior design platform with automated publishing and website-to-Monday.com synchronization.",
    stack: s("PHP, WordPress, JavaScript, Monday.com API, Webhooks"),
    features: ["Two-way Monday.com synchronization", "Webhook-based integrations", "Client-timezone publishing", "Payment-triggered reminders"] },
  { short: "LMS", note: "Internal project, no public link.", image: "/images/lms.png", title: "Learning management system",
    description: "Built a learning platform with course management and enrollment workflows.",
    stack: s("React.js, Node.js, Express.js, MongoDB"), features: [] },
  { short: "Real estate", note: "Internal project, no public link.", title: "Real estate website",
    description: "Built a real estate platform with property listings, search and enquiry features.",
    stack: s("React.js, Node.js, Express.js, MongoDB"), features: [] },
];
