/**
 * Single source of truth for the portfolio. Mirrors the CV
 * (public/Jannatul_Ferdous_Jerin_CV.pdf). Edit here and the whole site follows.
 */

export const SITE_URL = (import.meta.env.VITE_SITE_URL ?? "https://jerinportfolio-ten.vercel.app").replace(/\/$/, "");

export const profile = {
  name: "Jannatul Ferdous Jerin",
  firstNames: "Jannatul Ferdous",
  lastName: "Jerin",
  role: "Client Relations Professional",
  location: "Dhaka, Bangladesh",
  email: "jarinazaz@gmail.com",
  cv: "/Jannatul_Ferdous_Jerin_CV.pdf",
  availability: "Available for hire · Customer Relations roles",
  headline: "Customer relations professional who keeps clients happy and orders on track.",
  roles: ["Client Relations", "Customer Care", "Order Coordination", "English Consulting"],
  intro:
    "Customer Relationship Officer with hands-on experience in client care, order coordination and sales support. I'm looking for a full-time role where clear, caring communication in English and Bengali makes a difference for your customers.",
  summary:
    "Organized, proactive and detail-oriented professional with a Bachelor's degree in English and hands-on experience in customer relations, order coordination and one-to-one client consulting. I manage schedules, respond to inquiries, keep records and reports accurate, and handle sensitive information with care. Fluent in English and Bengali, I communicate clearly and calmly, and I enjoy turning customer concerns into resolved, satisfied relationships.",
  languages: [
    { name: "English", level: "Fluent (verbal & written)" },
    { name: "Bengali", level: "Native" },
  ],
};

/** Roles she is applying for: shown in the contact section and the recruiter summary. */
export const openTo = [
  "Customer Relationship Officer",
  "Client Service Executive",
  "Customer Support Executive",
  "Sales & Order Coordinator",
  "Account Coordinator",
] as const;

/** Recruiter quick view: the CV in 30 seconds. */
export const quickView = [
  { k: "Looking for", v: "Full-time customer relations, client service or coordination role" },
  { k: "Experience", v: "Customer Relationship Officer at Fatiha Venture Ltd.; nearly 4 years as an independent English consultant" },
  { k: "Education", v: "B.A. in English, East West University (CGPA 3.39)" },
  { k: "Languages", v: "English (fluent, verbal & written), Bengali (native)" },
  { k: "Top skills", v: "Client communication, order processing, lead follow-up, sales reporting, complaint resolution" },
  { k: "Tools", v: "Google Workspace, Microsoft Office" },
  { k: "Location", v: "Dhaka, Bangladesh" },
] as const;

export const links = {
  linkedin: "https://www.linkedin.com/in/jannatul-ferdous-jerin-422759259",
};

export const facts = [
  { k: "Most recent role", v: "Customer Relationship Officer" },
  { k: "Based in", v: "Dhaka, Bangladesh" },
  { k: "Degree", v: "B.A. in English" },
  { k: "Languages", v: "English & Bengali" },
];

/** Small floating badges around the hero monogram. */
export const highlights = ["4+ years with clients", "B.A. in English", "Bilingual EN · BN"] as const;

export const strengths = [
  {
    icon: "heart",
    title: "Client relationships",
    text: "Responsive, courteous support that resolves concerns and builds lasting trust.",
  },
  {
    icon: "flow",
    title: "Coordination",
    text: "Works with sales and operations teams to process orders, follow up on leads and keep deliveries on schedule.",
  },
  {
    icon: "chat",
    title: "Clear communication",
    text: "Fluent English, written and spoken, with careful records, concise reports and respect for confidentiality.",
  },
] as const;

export const skillGroups = [
  {
    title: "Communication",
    items: ["Fluent English (verbal & written)", "Bengali (native)", "Client communication", "Active listening"],
  },
  {
    title: "Client care",
    items: ["Relationship management", "Inquiry handling", "Complaint resolution", "Problem-solving"],
  },
  {
    title: "Operations & sales support",
    items: ["Order processing", "Lead follow-up", "Customer records", "Sales reporting", "Scheduling & coordination"],
  },
  {
    title: "Tools",
    items: ["Google Workspace", "Microsoft Office"],
  },
  {
    title: "Working style",
    items: ["Organized", "Proactive", "Detail-oriented", "Adaptable", "Responsible", "Confidential"],
  },
] as const;

export const experience = [
  {
    company: "Fatiha Venture Ltd.",
    role: "Customer Relationship Officer (CRO)",
    period: "May 2026 – Aug 2026",
    location: "Dhaka, Bangladesh",
    points: [
      "Managed customer relationships and responded to client inquiries.",
      "Processed orders and coordinated with sales and operations teams for timely delivery.",
      "Generated and followed up on sales leads to support business growth.",
      "Maintained customer records and prepared sales reports.",
      "Resolved customer concerns and kept satisfaction high.",
    ],
  },
  {
    company: "Self-employed",
    role: "Independent English Consultant",
    period: "Jun 2022 – Mar 2026",
    location: "Dhaka, Bangladesh",
    points: [
      "Provided personalized English guidance to individual clients.",
      "Stayed in regular contact to answer questions and provide solutions.",
      "Prepared progress summaries and reports to track outcomes and improve the service.",
      "Handled sensitive client information professionally and confidentially.",
    ],
  },
] as const;

export const education = [
  {
    school: "East West University",
    degree: "Bachelor of Arts in English",
    period: "Graduated 2026",
    location: "Dhaka, Bangladesh",
    result: "CGPA 3.39 / 4.00",
  },
  {
    school: "Siddheswari Girls' College",
    degree: "Higher Secondary Certificate (HSC)",
    period: "2020",
    location: "Dhaka, Bangladesh",
    result: "GPA 5.00 / 5.00",
  },
] as const;

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
