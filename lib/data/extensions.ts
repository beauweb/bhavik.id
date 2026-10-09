/**
 * CHROME WEB STORE EXTENSIONS
 * ------------------------------------------------------------------
 * Official browser extensions authored, engineered, and published by
 * Bhavik Panchal on the Chrome Web Store.
 */

export type ChromeExtension = {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  version: string;
  users: string;
  userCountRaw: number;
  rating: number;
  ratingCount?: number;
  status: "Published · Public";
  category: string;
  icon: string;
  storeUrl: string;
  supportUrl?: string;
  privacyUrl?: string;
  badge: string;
  highlights: string[];
  techStack: string[];
  metrics: {
    label: string;
    value: string;
  }[];
};

export const CHROME_EXTENSIONS: ChromeExtension[] = [
  {
    id: "paneward",
    name: "Paneward — Browser Privacy Lock",
    shortName: "Paneward",
    tagline: "Cover open Chrome web pages with a password or PIN. Auto-lock when idle or on startup.",
    description:
      "Engineered to prevent casual access to active browsing sessions. Draws an impenetrable client-side privacy curtain over open web pages without closing tabs or losing unsaved form states.",
    version: "v1.0.1",
    users: "7+ users",
    userCountRaw: 7,
    rating: 5.0,
    status: "Published · Public",
    category: "Privacy & Security",
    icon: "/extensions/paneward.png",
    storeUrl:
      "https://chromewebstore.google.com/detail/paneward-%E2%80%94-browser-privac/mdkoeaofafloliddjcloeojapldeflal",
    supportUrl: "https://paneward.bhavik.id/support/",
    privacyUrl: "https://paneward.bhavik.id/privacy/",
    badge: "Privacy Shield",
    highlights: [
      "Instant privacy curtain via toolbar click or Ctrl+Shift+L / ⌘+Shift+L shortcut",
      "Configurable idle auto-lock (1–60 mins), OS lock detection, and startup protection",
      "Salted PBKDF2-HMAC-SHA-256 local hash with 600,000 iterations for zero-leak security",
      "Optional paired phone remote lock with zero credential transmission",
      "Strict zero-tracking architecture — no ads, no analytics, no external servers",
    ],
    techStack: ["Manifest V3", "Web Crypto API", "PBKDF2-HMAC-SHA256", "Service Workers", "Content Scripts"],
    metrics: [
      { label: "Encryption", value: "PBKDF2-SHA256" },
      { label: "Iterations", value: "600,000" },
      { label: "Telemetry", value: "0% Trackers" },
    ],
  },
  {
    id: "tabrelief",
    name: "TabRelief — One-Click Tab Relief",
    shortName: "TabRelief",
    tagline: "Unload eligible idle tabs in one click to reduce unnecessary browser load without closing your session.",
    description:
      "Reclaims heavy system RAM using Chrome's native tab discard mechanism. Frees up system resources while keeping all tabs in your tab bar ready to restore on click.",
    version: "v1.0.0",
    users: "6+ users",
    userCountRaw: 6,
    rating: 5.0,
    status: "Published · Public",
    category: "Productivity & Memory",
    icon: "/extensions/tabrelief.png",
    storeUrl:
      "https://chromewebstore.google.com/detail/tabrelief-%E2%80%94-one-click-tab/mhdohndhmanihggookkjokjegflbmkah",
    badge: "Memory Engine",
    highlights: [
      "One-click native discard to reclaim gigabytes of RAM without closing browsing sessions",
      "Dual relief profiles: 'Balanced' (10+ min idle) & 'Deep Relief' (2+ min idle)",
      "Smart exclusion engine: protects active, pinned, audio-playing, and loading tabs",
      "Live telemetry dashboard displaying available system memory and sleeping tab count",
      "Completely local execution with zero analytics, cookies, or history inspection",
    ],
    techStack: ["Manifest V3", "Chrome Tabs Discard API", "System Memory Telemetry", "Client Engine"],
    metrics: [
      { label: "Modes", value: "Balanced / Deep" },
      { label: "Protected Tabs", value: "Audio & Pinned" },
      { label: "Memory Gain", value: "Native Discard" },
    ],
  },
  {
    id: "ip-monitor",
    name: "IP Address Monitor & Change Alerts",
    shortName: "IP Monitor",
    tagline: "Get instant notifications when your IP address changes. Perfect for security monitoring, VPN usage, and network tracking.",
    description:
      "A real-time network watcher running quietly in the background. Immediately sends desktop notifications whenever public IP changes or VPN network tunnels switch.",
    version: "v1.0",
    users: "405+ users",
    userCountRaw: 405,
    rating: 5.0,
    status: "Published · Public",
    category: "Developer Tools & Networking",
    icon: "/extensions/ip-monitor.png",
    storeUrl:
      "https://chromewebstore.google.com/detail/ip-address-monitor-change/mipjebeoaiadbpihcofhijbfphpdiiho",
    badge: "Network Telemetry",
    highlights: [
      "Real-time background polling for public IPv4 / IPv6 address updates",
      "Instant desktop alerts the moment network routes or VPN connections change",
      "Critical security companion for remote workers, developers, and VPN leak prevention",
      "Lightweight, battery-efficient background runner with near-zero overhead",
      "Over 405 active users with a verified 5-star rating on the Chrome Web Store",
    ],
    techStack: ["Manifest V3", "Chrome Notifications API", "Chrome Alarms", "Network Telemetry"],
    metrics: [
      { label: "Active Installs", value: "405+" },
      { label: "Store Rating", value: "★ 5.0 / 5.0" },
      { label: "Overhead", value: "< 5MB RAM" },
    ],
  },
  {
    id: "smart-download",
    name: "Smart Download Organizer",
    shortName: "Smart Download",
    tagline: "Downloads, automatically organized. Routes new downloads into designated folders by file extension.",
    description:
      "Intelligently routes browser downloads into dedicated category directories. Eliminates cluttered Downloads folders automatically using flexible extension-based rule routing.",
    version: "v1.0.0",
    users: "7+ users",
    userCountRaw: 7,
    rating: 5.0,
    status: "Published · Public",
    category: "Productivity & File Management",
    icon: "/extensions/smart-download.png",
    storeUrl:
      "https://chromewebstore.google.com/detail/smart-download-organizer/fhhnogjgjiklaboclnjimpbmbakkdfeo",
    badge: "Automated Routing",
    highlights: [
      "Automated folder sorting for Documents, Images, Media, Archives, Code, and Installers",
      "Custom extension-to-folder rules with granular enable/disable category controls",
      "Global pause/resume master switch that retains all custom organization rules",
      "Strict sandbox operation: never reads file contents, alters existing files, or transmits data",
      "Local storage persistence for all user preferences and aggregate download counters",
    ],
    techStack: ["Manifest V3", "Chrome Downloads API", "Local Storage", "Rules Engine"],
    metrics: [
      { label: "Rules Engine", value: "Custom Mappings" },
      { label: "Privacy", value: "100% On-Device" },
      { label: "Master Switch", value: "Instant Toggle" },
    ],
  },
];

export const EXTENSION_STATS = {
  totalExtensions: CHROME_EXTENSIONS.length,
  totalUsers: "420+",
  rating: "5.0 ★",
  publisher: "bhavik panchal",
  publisherBrand: "bhavik.id",
  manifestVersion: "Manifest V3",
  storeUrl: "https://chromewebstore.google.com/search/bhavik%20panchal",
} as const;
