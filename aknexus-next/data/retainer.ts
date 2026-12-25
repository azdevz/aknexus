// Content for the hourly-retainer positioning (see AK-Nexus-Website-Update-Brief.md).
// Keep claims here factual: no invented metrics, testimonials or client results.

export const BOOK_CALL_HREF = "/book";
export const PRICING_HREF = "/pricing";
export const CONTACT_HREF = "/contact";

export const CTA = {
  bookCall: "Book a 20-Minute Fit Call",
  explorePlans: "Explore Monthly Plans",
  viewWork: "View Our Work",
  discussPlan: "Discuss This Plan",
  similarChallenge: "Discuss a Similar Challenge",
  tellUs: "Tell Us What Needs to Get Done",
} as const;

export type ServiceIcon = "Globe" | "KanbanSquare" | "Workflow" | "Megaphone" | "Search" | "HeartHandshake";

export interface ServicePillar {
  slug: string;
  title: string;
  shortTitle: string;
  icon: ServiceIcon;
  summary: string;
  exampleTasks: [string, string, string];
  includes: string[];
  cta: string;
  metaDescription: string;
  workTags: string[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    slug: "website-delivery",
    title: "Website & Digital Delivery",
    shortTitle: "Website & Digital",
    icon: "Globe",
    summary:
      "Keep your website and digital projects moving, from updates and landing pages to new builds and integrations.",
    exampleTasks: ["Landing pages and site updates", "CMS publishing and QA", "CRM and analytics integrations"],
    includes: [
      "Website planning, updates, and ongoing management",
      "Landing pages and conversion-focused improvements",
      "CMS updates and content publishing",
      "Website QA, maintenance coordination, and issue tracking",
      "Website, CRM, analytics, and third-party integrations",
      "Digital product and SaaS delivery coordination",
    ],
    cta: "Discuss Website Support",
    metaDescription:
      "Flexible monthly support for website updates, landing pages, CMS publishing, QA and integrations. Use tracked weekly hours with AK Nexus.",
    workTags: ["Website & Digital Product"],
  },
  {
    slug: "project-management",
    title: "Project & Program Management",
    shortTitle: "Project Management",
    icon: "KanbanSquare",
    summary:
      "Turn ideas, backlogs, and scattered requests into clear plans, accountable owners, and delivered work.",
    exampleTasks: ["Roadmaps and sprint planning", "Jira, ClickUp or Asana setup", "Status reporting and RAID logs"],
    includes: [
      "Project planning, scoping, and prioritisation",
      "Roadmaps, sprint planning, and backlog management",
      "Jira, ClickUp, Monday, Asana, and other project-workspace setup",
      "Stakeholder and client communication",
      "RAID logs, dependencies, risks, and status reporting",
      "Delivery coordination across design, development, QA, and vendors",
    ],
    cta: "Discuss Project Delivery",
    metaDescription:
      "Hourly project and program management for founders and small teams: roadmaps, sprints, backlog, status reporting and vendor coordination.",
    workTags: ["Project & Program Management"],
  },
  {
    slug: "business-operations",
    title: "Business Operations",
    shortTitle: "Business Operations",
    icon: "Workflow",
    summary:
      "Build the workflows, documentation, and operating rhythm that help a small business run consistently.",
    exampleTasks: ["Process mapping and SOPs", "Internal dashboards and reporting", "CRM and workflow administration"],
    includes: [
      "Business process mapping and improvement",
      "SOPs, checklists, and operating documentation",
      "Team, vendor, and task coordination",
      "Internal dashboards and management reporting",
      "CRM and operational workflow administration",
      "Workflow automation and process quality checks",
    ],
    cta: "Improve My Operations",
    metaDescription:
      "Business operations support on a flexible retainer: process mapping, SOPs, dashboards, CRM administration and workflow automation.",
    workTags: ["Business Operations", "CRM & Automation"],
  },
  {
    slug: "marketing",
    title: "Marketing & Growth Operations",
    shortTitle: "Marketing & Growth",
    icon: "Megaphone",
    summary:
      "Plan and coordinate the marketing work that supports visibility, enquiries, and customer growth.",
    exampleTasks: ["Content calendars and briefs", "Email and CRM campaigns", "Campaign performance reporting"],
    includes: [
      "Inbound marketing planning and execution coordination",
      "Content calendars, briefs, and publishing workflows",
      "Campaign planning and performance reporting",
      "Email marketing and CRM campaign operations",
      "Lead-generation process support",
      "Marketing project and vendor coordination",
    ],
    cta: "Discuss Marketing Support",
    metaDescription:
      "Marketing and growth operations on tracked monthly hours: content calendars, campaigns, email and CRM operations, and reporting.",
    workTags: ["Marketing & SEO"],
  },
  {
    slug: "seo-aeo-geo",
    title: "SEO, AEO & GEO",
    shortTitle: "SEO, AEO & GEO",
    icon: "Search",
    summary:
      "Improve how people discover your business through search engines, local search, and AI answer experiences.",
    exampleTasks: ["Technical and on-page audits", "Local SEO and Google Business Profile", "AEO and GEO content structure"],
    includes: [
      "Technical and on-page SEO audits",
      "Local SEO and Google Business Profile support",
      "Semantic SEO and topical content planning",
      "AEO and GEO content structure and optimisation",
      "Content briefs, internal linking, and schema recommendations",
      "Citation and visibility monitoring where appropriate",
    ],
    cta: "Request an SEO Review",
    metaDescription:
      "SEO, AEO and GEO support for small businesses: technical audits, local SEO, content planning, schema and AI answer visibility.",
    workTags: ["Marketing & SEO"],
  },
  {
    slug: "customer-success",
    title: "Customer Success Management",
    shortTitle: "Customer Success",
    icon: "HeartHandshake",
    summary:
      "Give customers a consistent experience after the sale, while keeping onboarding, communication, and follow-through organised.",
    exampleTasks: ["Client onboarding", "Account follow-ups and health tracking", "Helpdesk and knowledge base"],
    includes: [
      "Customer and client onboarding",
      "Account communication and follow-ups",
      "Client health and delivery tracking",
      "Customer feedback and issue escalation",
      "Renewal and retention workflow support",
      "Knowledge bases, helpdesk processes, and customer reporting",
    ],
    cta: "Discuss Customer Success",
    metaDescription:
      "Customer success support on a monthly retainer: onboarding, account follow-ups, health tracking, helpdesk processes and retention workflows.",
    workTags: ["Customer Success"],
  },
];

export const AUTOMATION_EXAMPLES = [
  "CRM and lead-routing automation",
  "Make, Zapier, and n8n workflows",
  "AI-assisted content and operations workflows",
  "Reporting and notification automations",
  "CRM data synchronisation and duplicate prevention",
  "AI agents and LLM-enabled internal workflows where appropriate",
];

export interface RetainerPlan {
  id: string;
  name: string;
  price: string;
  pricePrefix?: string;
  weeklyHours: string;
  description: string;
  popular?: boolean;
  cta: string;
  features: string[];
}

const BASE_FEATURES = [
  "Access to the six core service areas",
  "One primary point of contact",
  "Weekly priority planning",
  "Tracked hours and work log",
  "Shared task board and progress visibility",
  "Monthly delivery review",
];

export const RETAINER_PLANS: RetainerPlan[] = [
  {
    id: "part-time",
    name: "Part-time",
    price: "$1,699",
    weeklyHours: "20 hours per week",
    description: "For founders who need steady, lighter execution support.",
    cta: "Choose Part-time",
    features: BASE_FEATURES,
  },
  {
    id: "full-time",
    name: "Full-time",
    price: "$2,999",
    weeklyHours: "40 hours per week",
    description: "Consistent capacity for ongoing delivery and day-to-day business priorities.",
    popular: true,
    cta: "Choose Full-time",
    features: BASE_FEATURES,
  },
  {
    id: "team",
    name: "Team",
    price: "$5,499",
    weeklyHours: "80 hours per week",
    description: "For businesses and agencies managing several workstreams at the same time.",
    cta: "Choose Team",
    features: [
      "Access to the six core service areas",
      "One primary point of contact",
      "Coordinated specialist support as required",
      "Weekly priority planning",
      "Tracked hours and work log",
      "Shared task board and progress visibility",
      "Monthly delivery review",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    price: "$7,799",
    pricePrefix: "From",
    weeklyHours: "120+ hours per week",
    description:
      "For companies that need a larger, ongoing extension of their internal operations and delivery capacity.",
    cta: "Talk to Us",
    features: [
      "Access to the six core service areas",
      "One primary point of contact",
      "Coordinated specialist support as required",
      "Agreed workstream owners and delivery cadence",
      "Tracked hours and work log",
      "Shared task board and progress visibility",
      "Monthly delivery review",
    ],
  },
];

export const RETAINER_STEPS = [
  { title: "Choose your weekly capacity", body: "Select the monthly plan that matches the amount of support you need." },
  { title: "Agree the priorities", body: "We create a shared task list and define the most important work for the week." },
  { title: "Use hours across services", body: "Allocate time to the tasks that matter, across the six core service areas." },
  { title: "Track and review delivery", body: "Hours and progress are visible; priorities are reviewed regularly." },
];

export const DELIVERY_PROCESS = [
  { title: "Fit call", body: "Discuss the business, current bottlenecks, time zone, and expected workload." },
  { title: "Scope and setup", body: "Agree services, weekly hours, communication channels, tools, and the first priorities." },
  { title: "Kickoff", body: "Set up the task board, access, owners, and reporting rhythm." },
  { title: "Weekly execution", body: "Work through the agreed priorities and keep progress visible." },
  { title: "Monthly review", body: "Review hours, completed work, blockers, and next-month priorities." },
];

export const HOW_IT_WORKS_DETAIL = [
  { title: "Start with a fit call", body: "We learn about the business, the workload, and the bottlenecks slowing things down. If AK Nexus is not the right fit, we will say so." },
  { title: "Agree the capacity", body: "Select the weekly hour allocation and the service areas that matter first. Capacity is finite, so we agree what comes first." },
  { title: "Set up the workspace", body: "Agree task management, access, communication channels, reporting, and how approvals work. We use your existing tools where practical." },
  { title: "Prioritise the work", body: "Maintain one shared backlog and agree what matters each week. New requests are added to the backlog and prioritised together." },
  { title: "Execute and report", body: "Track hours, completed tasks, decisions, and blockers so you can see where your allocated time is going." },
  { title: "Review and adjust", body: "Use the monthly review to change priorities or capacity as the business evolves." },
];

export const PROBLEM_CARDS = [
  "Work gets stuck because nobody owns the next step.",
  "Projects, tasks, and communication live in too many tools.",
  "Marketing activity is inconsistent or difficult to measure.",
  "Customers and clients need better follow-up.",
];

export const AUDIENCES = [
  {
    title: "Startups & Founders",
    body: "Get help turning product, website, marketing, and operational priorities into a managed delivery plan.",
  },
  {
    title: "Small Businesses",
    body: "Get consistent support for the digital and operational work that keeps the business moving.",
  },
  {
    title: "Solo Agency Owners & Small Agencies",
    body: "Add project coordination, client communication, SEO, delivery, and operations capacity without immediately hiring another employee.",
  },
];

export const DIFFERENTIATORS = [
  { title: "One point of contact", body: "Priorities and communication stay organised." },
  { title: "Flexible capacity", body: "Choose the weekly allocation that fits your workload." },
  { title: "Cross-functional support", body: "Use hours across the agreed service areas." },
  { title: "Transparent time tracking", body: "See where allocated hours are spent." },
  { title: "Delivery discipline", body: "Work is planned, prioritised, and reviewed." },
  { title: "Tools that fit your business", body: "Work with the systems you already use where practical." },
];

// Candidate case studies from the brief. Confirm client permission, exact role,
// dates and outcomes before publishing to production. No invented metrics.
export interface CaseStudy {
  slug: string;
  name: string;
  industry: string;
  challenge: string;
  role: string;
  services: string[];
  result: string;
  tags: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "ai4privacy",
    name: "AI4Privacy",
    industry: "AI data & privacy platform",
    challenge: "Coordinate product development, marketing, inbound sales, and content workflows against business objectives.",
    role: "Project and operations management, delivery coordination, marketing and inbound-sales support, roadmap tracking.",
    services: ["Project & Program Management", "Business Operations", "Marketing & Growth Operations"],
    result: "Cross-functional workstreams run from one roadmap and one delivery rhythm.",
    tags: ["Project & Program Management", "Business Operations", "Marketing & SEO"],
  },
  {
    slug: "qleadspro",
    name: "QLeadsPro",
    industry: "Lead management for sales teams",
    challenge: "Fragmented enquiry handling, duplicate records, and inconsistent lead qualification.",
    role: "Connected lead capture with CRM workflows and qualification through messaging and agent-assisted calls.",
    services: ["Business Operations", "Website & Digital Delivery"],
    result: "Lead capture, qualification, and duplicate management handled in one CRM-connected workflow.",
    tags: ["CRM & Automation", "Website & Digital Product"],
  },
  {
    slug: "rentmyride",
    name: "RentMyRide",
    industry: "UAE car-rental marketplace (B2B & B2C)",
    challenge: "Deliver a digital rental experience covering availability, booking, and business workflows.",
    role: "Product and project delivery for the marketplace experience.",
    services: ["Website & Digital Delivery", "Project & Program Management"],
    result: "Marketplace booking journey delivered for both business and consumer users.",
    tags: ["Website & Digital Product", "Project & Program Management"],
  },
  {
    slug: "ftt-car-recovery",
    name: "FTT Car Recovery",
    industry: "Vehicle recovery, Abu Dhabi",
    challenge: "Improve local discovery for service-specific and location-specific searches.",
    role: "Local SEO planning, Google Business Profile optimisation, service-page structure, and local content.",
    services: ["SEO, AEO & GEO", "Website & Digital Delivery"],
    result: "Service and location pages restructured around how local customers search.",
    tags: ["Marketing & SEO"],
  },
];

export const WORK_FILTERS = [
  "Website & Digital Product",
  "Project & Program Management",
  "Business Operations",
  "Marketing & SEO",
  "CRM & Automation",
  "Customer Success",
];

export const RETAINER_FAQS = [
  {
    question: "What type of businesses do you work with?",
    answer:
      "Solo founders, startups, small businesses, and independent agency owners that need flexible execution support across delivery, operations, marketing, and customer relationships.",
  },
  {
    question: "Can I use my hours across different services?",
    answer:
      "Yes. Hours can be allocated across the agreed AK Nexus service areas. Work is prioritised together so the available capacity is used on the most important tasks. It does not mean every service is delivered at the same time.",
  },
  {
    question: "Am I hiring one person or a team?",
    answer:
      "You work with one primary point of contact who plans, prioritises, and is accountable for delivery. Where the work needs it, specialists from a small trusted network are brought in. Larger plans (80 and 120+ hours per week) are pooled team hours across several people, not one person's time.",
  },
  {
    question: "How are hours tracked?",
    answer:
      "Time is logged against tasks on a shared task board, so you can see what was worked on and how long it took. You receive a work log summary and review it at the monthly delivery review.",
  },
  {
    question: "Do unused hours roll over?",
    answer:
      "The exact policy is confirmed in your service agreement before you start. Ask about it on the fit call and we will explain how it applies to your plan.",
  },
  {
    question: "Can I increase or reduce my hours?",
    answer:
      "Yes. Capacity can be changed as your workload changes. The notice period and the date a revised plan takes effect are set out in your agreement.",
  },
  {
    question: "Do you work with clients in the US, Canada, Australia, Germany, and the UAE?",
    answer:
      "Yes. AK Nexus works remotely. On the fit call we agree working hours and the timezone overlap you need, so communication and handoffs happen at predictable times.",
  },
  {
    question: "Can you work inside our existing tools?",
    answer:
      "Usually, where access and permissions allow. We regularly work in tools such as Jira, ClickUp, Asana, Monday, HubSpot, GoHighLevel, Make, Zapier, and n8n.",
  },
  {
    question: "Can I start with a one-off project?",
    answer:
      "Yes, where the scope is clear. One-off projects are quoted separately from the monthly retainers. For smaller needs we can also discuss a short paid pilot after a fit call.",
  },
  {
    question: "What is not included in the monthly fee?",
    answer:
      "External ad spend, paid software subscriptions and licences, hosting, other third-party charges, and separately scoped specialist or production work such as large one-off builds.",
  },
  {
    question: "Do you guarantee SEO rankings, leads, or revenue?",
    answer:
      "No. Those depend on factors outside our control. We commit to the agreed work, transparent time tracking, and clear reporting on what was delivered.",
  },
  {
    question: "How quickly can we start?",
    answer:
      "Kickoff can usually begin within 48 hours after scope, agreement, and access are complete, subject to available capacity. We confirm the start date before you commit.",
  },
];

export const PRICING_TERMS = [
  { label: "Capacity", body: "Team and Scale plans are pooled hours across a coordinated team, not one person working 80 or 120 hours a week." },
  { label: "Prioritisation", body: "Hours can be used across service areas, but work is prioritised together. Not every service runs at the same time." },
  { label: "Tracking", body: "Time is logged against tasks on a shared board, with a work log summary and a monthly delivery review." },
  { label: "Not included", body: "Ad spend, software licences, hosting, third-party costs, and large one-off builds are quoted or billed separately." },
  { label: "Agreement", body: "Unused hours, overages, minimum term, notice period, and billing date are confirmed in your service agreement before kickoff." },
];

export const ENQUIRY_OPTIONS = {
  companyTypes: ["Startup", "Small business", "Agency", "Other"],
  weeklyHours: ["Under 10", "10–20", "20–40", "40–80", "80+"],
  plans: ["Not sure yet", "Part-time (20 hrs/week)", "Full-time (40 hrs/week)", "Team (80 hrs/week)", "Scale (120+ hrs/week)", "One-off project"],
  timeframes: ["As soon as possible", "Within a month", "In 1–3 months", "Just exploring"],
  services: SERVICE_PILLARS.map((s) => s.title),
};
