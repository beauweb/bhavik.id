/**
 * SINGLE SOURCE OF TRUTH for everything a visitor reads on bhavik.id.
 * All facts trace to Bhavik's CV + his published WordPress.org work.
 * Edit here — sections, palette, terminal, and CV links update together.
 */

export const CAREER_START = 2015; // CV: first role, Samcom Technobrains, 2014

export function yearsSince(year: number = CAREER_START): number {
  return Math.max(1, new Date().getFullYear() - year);
}

export const PROFILE = {
  name: "Bhavik Panchal",
  role: "Senior Software Engineer",
  // CV headline, condensed
  tagline:
    "Enterprise WordPress platforms, AWS & Linux infrastructure, and web systems engineered for speed and security.",
  location: "Ahmedabad, India",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",
  email: "hello@bhavik.id",
  phone: "+91 80000 03814",
  phoneRaw: "+918000003814",
  whatsAppUrl: "https://wa.me/918000003814",
  domain: "bhavik.id",
  cvPath: "/Bhavik-Panchal-CV.pdf",
  // Summary shown in the About/Profile section
  summary: [
    `11+ years building things that don't break. I work at the intersection of WordPress engineering, cloud infrastructure, and performance — owning problems end to end, from architecture to deployment.`,
    "I'm a WordPress Core Contributor, open-source plugin author, and the kind of engineer who doesn't leave a problem unresolved. Give me a hard challenge and I'll stay at it until it's done — that's not a claim, it's how I'm built.",
  ],
  languages: ["English", "Hindi", "Gujarati"], // CV: Fluent Typing Speed section
  
  // Professional typing skills - multi-language proficiency
  typingSkills: {
    speed: 60, // WPM
    accuracy: 95, // percentage
    languages: ["English", "Hindi", "Gujarati"],
    description: "Professional typing speed with 95%+ accuracy across English, Hindi, and Gujarati",
  },
  
  // Technical expertise highlights
  specialties: [
    {
      title: "Linux Terminal Mastery",
      description: "Advanced command-line operations, shell scripting, and system administration",
      icon: "terminal",
    },
    {
      title: "Professional Typing",
      description: "60+ WPM with 95%+ accuracy in English, Hindi, and Gujarati",
      icon: "keyboard",
    },
  ],
} as const;

export const LINKS = {
  github: {
    label: "GitHub",
    handle: "beauweb",
    url: "https://github.com/beauweb",
  },
  linkedin: {
    label: "LinkedIn",
    handle: "bhavikpanchalofficial",
    url: "https://www.linkedin.com/in/bhavikpanchalofficial/",
  },
  medium: {
    label: "Medium",
    handle: "@beaubhavik",
    url: "https://beaubhavik.medium.com",
  },
  x: {
    label: "X / Twitter",
    handle: "@bhavikdev",
    url: "https://x.com/bhavikdev",
  },
  wordpress: {
    label: "WordPress.org",
    handle: "profiles/beaubhavik",
    url: "https://profiles.wordpress.org/beaubhavik/",
  },
  dailydev: {
    label: "daily.dev",
    handle: "beaubhavik",
    url: "https://daily.dev/beaubhavik",
  },
  mastodon: {
    label: "Mastodon",
    handle: "@beaubhavik@mastodon.social",
    url: "https://mastodon.social/@beaubhavik",
  },
  discord: {
    label: "Discord",
    handle: "direct message",
    url: "https://discord.com/users/1293830452507049996",
  },
} as const;

/** Published open-source work — verified on WordPress.org. */
export const OSS = {
  name: "Frozzer",
  tag: "Disable Updates & Update Control",
  version: "1.1.0",
  url: "https://wordpress.org/plugins/frozzer/",
  profileUrl: LINKS.wordpress.url,
  // Straight from the plugin's WordPress.org listing
  desc: "A free update-control plugin that freezes WordPress core, plugin, and theme updates — globally with one click, or per individual item. Ships with an activity log, dashboard status widget, colour-coded admin-bar indicator, settings export/import, and WP-CLI support.",
  audience: "Built for agencies, developers, and site owners who decide exactly when updates happen.",
  features: [
    "global & per-item freeze",
    "activity log",
    "admin-bar status",
    "WP-CLI",
    "settings export/import",
  ],
} as const;

/** WordPress.org Open Source Contributor profile and achievements */
export const WORDPRESS_CONTRIBUTOR = {
  username: "beaubhavik",
  displayName: "Bhavik",
  profileUrl: "https://profiles.wordpress.org/beaubhavik/",
  role: "Senior WordPress Engineer",
  subtitle: "Open Source Contributor",
  
  // Main description
  description: "I actively contribute to the WordPress ecosystem through core contributions and open-source plugin development, helping improve the platform used by millions of websites worldwide.",
  
  // Official badges - verified achievements on WordPress.org
  badges: [
    {
      id: "core-contributor",
      title: "WordPress Core Contributor",
      description: "Official contributor to the WordPress Core project.",
      icon: "code", // can be used to map to an icon
    },
    {
      id: "plugin-developer",
      title: "Plugin Developer",
      description: "Published and maintains plugins on WordPress.org.",
      icon: "package",
    },
  ],
  
  // Featured plugin
  featuredPlugin: {
    name: "Frozzer – Update Control",
    slug: "frozzer",
    description: "A lightweight plugin that gives administrators fine-grained control over WordPress core, plugin and theme updates.",
    url: "https://wordpress.org/plugins/frozzer/",
    version: "1.1.0",
  },
  
  // Open source journey timeline
  timeline: [
    {
      id: "start",
      year: 2014,
      label: "Started contributing to WordPress",
      description: "Began professional WordPress development journey",
    },
    {
      id: "plugin-dev",
      year: 2020,
      label: "Published Frozzer",
      description: "Released first official WordPress.org plugin",
    },
    {
      id: "plugin-badge",
      year: 2020,
      label: "Earned Plugin Developer badge",
      description: "Recognized as an official plugin developer",
    },
    {
      id: "core",
      year: 2022,
      label: "Contributed to WordPress Core",
      description: "Started contributing to the WordPress core project",
    },
    {
      id: "ongoing",
      year: 2026,
      label: "Continuing Open Source Contributions",
      description: "Active contributor to WordPress ecosystem",
    },
  ],
} as const;

export type Experience = {
  version: string;
  company: string;
  role: string;
  location: string;
  start: number;
  end: number | null; // null = present
  startLabel?: string; // optional finer-grained label (e.g. "Aug 2025")
};

/** CV: Experience — newest first. Framed as production releases. */
export const EXPERIENCE: Experience[] = [
  {
    version: "v7",
    company: "BOSC Tech Labs Private Limited",
    role: "WordPress Developer",
    location: "Gandhinagar",
    start: 2025,
    end: null,
    startLabel: "Aug 2025",
  },
  {
    version: "v6",
    company: "Beardog Digital, LLC",
    role: "Senior Software Engineer",
    location: "Ahmedabad",
    start: 2024,
    end: 2025,
  },
  {
    version: "v5",
    company: "DRC Systems India Limited",
    role: "Senior Software Engineer",
    location: "Gandhinagar",
    start: 2022,
    end: 2024,
  },
  {
    version: "v4",
    company: "Webslaw India Pvt. Ltd",
    role: "Senior Software Engineer",
    location: "Ahmedabad",
    start: 2020,
    end: 2022,
  },
  {
    version: "v3",
    company: "TOPS Infosolutions Pvt. Ltd",
    role: "Software Engineer",
    location: "Ahmedabad",
    start: 2019,
    end: 2020,
  },
  {
    version: "v2",
    company: "Vyomdisk India Pvt. Ltd",
    role: "WordPress Developer",
    location: "Ahmedabad",
    start: 2018,
    end: 2019,
  },
  {
    version: "v1",
    company: "Samcom Technobrains",
    role: "WordPress Developer",
    location: "Ahmedabad",
    start: 2014,
    end: 2018,
  },
];

/** Current OS release — tracks the newest deployment automatically. */
export const OS_VERSION = `v${EXPERIENCE.length}`;

export function spanLabel(e: Experience): string {
  const end = e.end ?? new Date().getFullYear();
  const years = Math.max(1, end - e.start);
  const plus = e.end === null ? "+" : "";
  return `${years}${plus} ${years === 1 && !plus ? "yr" : "yrs"}`;
}

/** CV: Education */
export const EDUCATION = [
  { degree: "M.C.A", school: "Gujarat Technological University (GTU)", years: "2010 – 2013" },
  { degree: "BCA", school: "Gujarat University (GU)", years: "2007 – 2010" },
  { degree: "HSC", school: "Bhavna H.S. Vidhyalay (GSHSEB)", years: "2006 – 2007" },
  { degree: "SSC", school: "Bhavna H.S. Vidhyalay (GSEB)", years: "2004 – 2005" },
] as const;

/** Derived strictly from CV skill blocks + summary. */
export type Capability = {
  id: string;
  title: string;
  desc: string;
  tags: string[];
};

export const CAPABILITIES: Capability[] = [
  {
    id: "wordpress",
    title: "Enterprise WordPress",
    desc: "Custom plugin and theme engineering, dynamic ecommerce builds, and CMS work across WordPress, Drupal, and CodeIgniter-backed systems.",
    tags: ["plugins", "themes", "ecommerce"],
  },
  {
    id: "infra",
    title: "Cloud & Server Infrastructure",
    desc: "AWS across EC2, S3, RDS, Lambda, and LightSail. Linux administration, shell scripting, system security, and network configuration.",
    tags: ["aws", "linux", "security"],
  },
  {
    id: "performance",
    title: "Performance Engineering",
    desc: "Google PageSpeed and Core Web Vitals optimization — making heavy sites fast and keeping them that way in production.",
    tags: ["core web vitals", "pagespeed"],
  },
  {
    id: "api",
    title: "API Design & Integration",
    desc: "RESTful API development end to end — CRUD services, JSON contracts, HTTP endpoints, and third-party integrations via AJAX.",
    tags: ["rest", "json", "integration"],
  },
  {
    id: "problem-solving",
    title: "Non-Stop Problem Solver",
    desc: "Relentless debugging and problem-solving mindset. If it can be solved in development, I'll find a way — no matter how long it takes.",
    tags: ["debugging", "persistence", "development"],
  },
  {
    id: "devops",
    title: "CI/CD & Automation",
    desc: "GitLab CI/CD pipelines, automated build and deploy workflows, and Git-based collaboration across teams.",
    tags: ["gitlab ci", "automation", "git"],
  },
];

export type StackGroup = "backend" | "frontend" | "infrastructure" | "data" | "tooling";

export type StackItem = {
  name: string;
  note: string;
  group: StackGroup;
  since?: number; // only where the CV supports a date
};

export const STACK: StackItem[] = [
  { name: "PHP", note: "primary backend language across every role", group: "backend", since: 2014 },
  { name: "WordPress", note: "core discipline — plugins, themes, integrations", group: "backend", since: 2014 },
  { name: "CodeIgniter", note: "framework work on dynamic web applications", group: "backend" },
  { name: "Drupal", note: "additional CMS engineering experience", group: "backend" },
  { name: "Node.js", note: "event-driven, non-blocking backend services", group: "backend" },
  { name: "REST APIs", note: "design & integration — CRUD, JSON, HTTP endpoints", group: "backend" },
  { name: "React.js", note: "component-driven SPAs — state, props, virtual DOM", group: "frontend" },
  { name: "JavaScript / jQuery", note: "interactive frontends and AJAX data flows", group: "frontend" },
  { name: "HTML / CSS", note: "responsive layouts and UI implementation", group: "frontend" },
  { name: "AWS", note: "EC2 · S3 · RDS · Lambda · LightSail — 11+ yrs in production", group: "infrastructure" },
  { name: "Linux", note: "server administration, shell scripting, hardening", group: "infrastructure" },
  { name: "Networking", note: "infrastructure, configuration, troubleshooting", group: "infrastructure" },
  { name: "MySQL", note: "schema design, storage, query performance", group: "data" },
  { name: "Git / GitHub", note: "branching, merging, collaboration workflows", group: "tooling" },
  { name: "GitLab CI/CD", note: "automated build and deploy pipelines", group: "tooling" },
  { name: "Shell Scripting", note: "command-line automation on Linux", group: "tooling" },
];

export const STACK_GROUPS: { id: StackGroup | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "backend", label: "Backend" },
  { id: "frontend", label: "Frontend" },
  { id: "infrastructure", label: "Infra" },
  { id: "data", label: "Data & Obs" },
  { id: "tooling", label: "Tooling" },
];

/** Section registry — drives nav, palette, and scroll-spy. */
export const SECTIONS = [
  { id: "hero", label: "Boot", num: "00" },
  { id: "profile", label: "Profile", num: "01" },
  { id: "capabilities", label: "Capabilities", num: "02" },
  { id: "stack", label: "Stack", num: "03" },
  { id: "oss", label: "Open Source", num: "04" },
  { id: "wordpress", label: "WordPress.org", num: "05" },
  { id: "experience", label: "History", num: "06" },
  { id: "terminal", label: "Terminal", num: "07" },
  { id: "contact", label: "Connect", num: "08" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];
