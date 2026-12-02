import {
  BrainCircuit,
  CheckCircle2,
  CircleDollarSign,
  CloudCog,
  Code2,
  Compass,
  DatabaseZap,
  Download,
  Figma,
  FileText,
  Gauge,
  Globe,
  Headphones,
  Layers3,
  type LucideIcon,
  MessagesSquare,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TestTube2,
  TimerReset,
  UsersRound,
  Workflow,
} from "lucide-react";

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Projects", href: "#featured-projects" },
  { label: "FAQ", href: "#faq" },
];

export const trustBadges = [
  "End-to-End Development",
  "AI-Powered Solutions",
  "Scalable Architecture",
  "Long-Term Support",
];

export const services = [
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native-feeling mobile apps for founders and teams who need reliable launch velocity without losing product polish.",
    benefits: ["Product-ready flows", "Store launch support", "Maintainable codebases"],
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    description:
      "Operational tools, SaaS products, CRM systems, and web apps shaped around the exact way your business works.",
    benefits: ["Clear ownership", "Role-based workflows", "Built for iteration"],
  },
  {
    icon: DatabaseZap,
    title: "Backend & API Development",
    description:
      "Secure APIs, data models, integrations, and backend foundations that keep your product dependable as traffic grows.",
    benefits: ["Clean API contracts", "Database planning", "Integration-ready"],
  },
  {
    icon: CloudCog,
    title: "Cloud Deployment & Automation",
    description:
      "Deployment pipelines, infrastructure setup, and release automation that make shipping feel calm and repeatable.",
    benefits: ["Stable releases", "Environment parity", "Monitoring-ready"],
  },
  {
    icon: BrainCircuit,
    title: "AI & Intelligent Automation",
    description:
      "AI agents, RAG systems, workflow automation, and LLM features embedded where they solve real business problems.",
    benefits: ["Practical AI use cases", "Human review loops", "Measurable outcomes"],
  },
];

export const whyChoose = [
  {
    icon: Layers3,
    title: "End-to-End Product Development",
    description: "From idea to deployment, one team, zero handoffs.",
  },
  {
    icon: TimerReset,
    title: "Fast and Transparent Delivery",
    description: "Clear milestones and weekly updates, no black boxes.",
  },
  {
    icon: ShieldCheck,
    title: "Scalable Architecture",
    description: "Built to handle growth without costly rewrites.",
  },
  {
    icon: Sparkles,
    title: "AI Integration Expertise",
    description: "Modern AI capabilities embedded where they add real value.",
  },
  {
    icon: Headphones,
    title: "Long-Term Support",
    description: "Active maintenance and iteration after launch.",
  },
];

export const processSteps = [
  {
    icon: MessagesSquare,
    title: "Discovery Call",
    description: "We map the business goal, users, risks, and first useful release.",
  },
  {
    icon: CheckCircle2,
    title: "Requirement Analysis",
    description: "The scope becomes a practical feature plan with dependencies called out.",
  },
  {
    icon: Figma,
    title: "Proposal & Timeline",
    description: "You get clear milestones, pricing assumptions, and delivery checkpoints.",
  },
  {
    icon: Layers3,
    title: "UI/UX Design",
    description: "Core screens and user flows are designed before heavy development starts.",
  },
  {
    icon: Code2,
    title: "Development",
    description: "We build in focused cycles with weekly demos and visible progress.",
  },
  {
    icon: TestTube2,
    title: "Testing",
    description: "Features are checked across devices, edge cases, and expected workflows.",
  },
  {
    icon: Rocket,
    title: "Deployment",
    description: "The release is shipped with production settings, monitoring, and rollback paths.",
  },
  {
    icon: Workflow,
    title: "Maintenance & Support",
    description: "After launch, we keep improving performance, reliability, and product fit.",
  },
];

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  title: string;
  caption: string;
  orientation?: "portrait" | "landscape";
  highlights?: string[];
}

export interface FeaturedProject {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  client: string;
  industry: string;
  metadataThirdLabel: string;
  metadataThirdValue: string;
  highlights: string[];
  cardOutcomes: { icon: LucideIcon; label: string }[];
  ctaCaption: string;
  solutionBadge: string;
  bottlenecks: { title: string; detail: string }[];
  solutions: { title: string; detail: string }[];
  metrics: {
    value: string;
    label: string;
    detail: string;
    accent: "primary" | "secondary";
  }[];
  keyFeatures: {
    icon: LucideIcon;
    label: string;
    description: string;
  }[];
  servicesProvided: string[];
  gallerySubtitle?: string;
  gallery?: ProjectGalleryItem[];
  modalFooter: {
    title: string;
    description: string;
  };
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: "vidisha-detergent",
    name: "Vidisha Detergent",
    category: "Dealer Management Platform",
    tagline: "Dealer operations, digitized",
    description:
      "Developed a centralized dealer management platform integrated with Tally, enabling dealers to securely access voucher details, view transaction history, and download receipts anytime from anywhere.",
    client: "Vidisha Detergent",
    industry: "FMCG & Distribution",
    metadataThirdLabel: "Integration",
    metadataThirdValue: "Tally ERP",
    highlights: [
      "Secure dealer access",
      "Business record visibility",
      "Tally ERP Integrated",
    ],
    cardOutcomes: [
      { icon: Gauge, label: "Faster record access" },
      { icon: FileText, label: "Receipt downloads" },
      { icon: CircleDollarSign, label: "Clear transactions" },
    ],
    ctaCaption:
      "Built around faster access, less manual coordination, and dealer transparency.",
    solutionBadge: "★ 3-Phase Evolution",
    bottlenecks: [
      {
        title: "Manual record-sharing delays",
        detail:
          "Factory accounts team spent hours daily generating and sending balance statements.",
      },
      {
        title: "Zero self-service visibility",
        detail:
          "Dealers had no direct window into past orders, outstanding dues, or dispatch slips.",
      },
      {
        title: "Friction & paper reliance",
        detail:
          "High volume of phone calls, WhatsApp messages, and delayed physical receipts caused operational bottlenecks.",
      },
    ],
    solutions: [
      {
        title: "Phase 1 — Self-Serve Dealer Portal & Tally Sync",
        detail:
          "Secure authentication and automated bidirectional Tally integration giving dealers 24/7 mobile access to ledgers, vouchers, and instant PDF receipts.",
      },
      {
        title: "Phase 2 — Centralized Admin Dashboard",
        detail:
          "Trusted by the client for a second phase, we built a secure management dashboard for internal teams to monitor all dealer accounts, balances, and activity in one place.",
      },
      {
        title: "Phase 3 — Google Play Store Deployment",
        detail:
          "Scaling the platform to Android—executing all required Google Play Console testing tracks, compliance checks, and production readiness for official Play Store release.",
      },
    ],
    metrics: [
      {
        value: "0",
        label: "Manual Calls Needed",
        detail:
          "Dealers check ledger records, vouchers, and statements independently.",
        accent: "primary",
      },
      {
        value: "< 5 Sec",
        label: "Receipt Downloads",
        detail:
          "Instant generation of digital payment vouchers and dispatch slips.",
        accent: "secondary",
      },
      {
        value: "100%",
        label: "Real-Time Tally Sync",
        detail:
          "Automated reconciliation connecting back-office books with dealer screens.",
        accent: "primary",
      },
    ],
    keyFeatures: [
      {
        icon: ShieldCheck,
        label: "Secure Dealer Authentication",
        description:
          "Role-based login giving verified dealers instant access to their accounts.",
      },
      {
        icon: Workflow,
        label: "Real-Time Tally Sync",
        description:
          "Automated bidirectional integration syncing ledgers, vouchers, and balances.",
      },
      {
        icon: Download,
        label: "Instant Receipt & Voucher Downloads",
        description:
          "On-demand access to transaction history and downloadable PDF receipts.",
      },
      {
        icon: UsersRound,
        label: "Centralized Admin Dashboard (Phase 2)",
        description:
          "Unified management portal for internal teams to oversee all dealer accounts and activity.",
      },
      {
        icon: Smartphone,
        label: "Android App & Play Store Release (Phase 3)",
        description:
          "Native mobile experience built, tested, and verified for Google Play Store deployment.",
      },
      {
        icon: CloudCog,
        label: "Scalable Cloud Architecture",
        description:
          "Reliable infrastructure supporting multi-phase expansion without downtime.",
      },
    ],
    servicesProvided: [
      "Custom Software Development",
      "Tally ERP Integration",
      "Admin Dashboard Engineering",
      "Android App & Play Store Deployment",
      "Backend & API Development",
      "Cloud Deployment & Automation",
    ],
    gallerySubtitle:
      "Dealer mobile onboarding, secure passkey/authenticator login, permissions, and centralized admin portal.",
    gallery: [
      {
        src: "/images/projects/vidisha-detergent/01-dealer-registration.jpeg",
        alt: "Vidisha Detergent mobile app registration screen with GST, PAN, Microsoft Authenticator, and passkey signup",
        title: "Dealer Registration & KYC",
        caption:
          "Onboarding flow capturing dealer name, phone, GST, and PAN with Microsoft Authenticator or device passkey registration.",
        orientation: "portrait",
        highlights: [
          "GST & PAN verification fields",
          "Microsoft Authenticator enrollment",
          "Device passkey registration",
        ],
      },
      {
        src: "/images/projects/vidisha-detergent/02-app-permissions.jpeg",
        alt: "Vidisha Detergent Android app permissions prompt for backend sync and PDF ledger export",
        title: "Backend & PDF Export Permissions",
        caption:
          "Clear runtime permission prompt enabling Care Detergents backend sync and local ledger PDF downloads.",
        orientation: "portrait",
        highlights: [
          "Secure Care Detergents API sync",
          "On-device ledger PDF export",
          "Play Store privacy compliance",
        ],
      },
      {
        src: "/images/projects/vidisha-detergent/03-dealer-login.jpeg",
        alt: "Vidisha Detergent mobile app Welcome Back login screen with phone number, password, and device passkey",
        title: "Secure Dealer Login",
        caption:
          "Password and biometric device passkey authentication giving dealers quick access to their accounts.",
        orientation: "portrait",
        highlights: [
          "Registered +91 phone & password login",
          "One-tap biometric device passkey",
          "Quick account switching support",
        ],
      },
      {
        src: "/images/projects/vidisha-detergent/04-admin-dashboard.jpeg",
        alt: "Care Admin centralized web dashboard showing dealer directory, regex search, and Tally ledger attachment",
        title: "Care Admin Dashboard (Phase 2)",
        caption:
          "Internal admin portal for managing dealer accounts, searching Tally ledgers with regex, and attaching accounts.",
        orientation: "landscape",
      },
    ],
    modalFooter: {
      title: "Need a custom portal or Tally integration like this?",
      description:
        "Tell us about your dealer network or operations and get a practical roadmap.",
    },
  },
  {
    id: "orchard-gate-llc",
    name: "Orchard Gate LLC",
    category: "DNS Recovery & Full Website Rebuild",
    tagline: "Zero-loss DNS transfer & Phase 2 rebuild",
    description:
      "Executed a safe, zero-data-loss DNS transfer across GoDaddy and external hosting without legacy account credentials, then rebuilt the complete website structure and B2B coffee-sourcing experience in Phase 2.",
    client: "Orchard Gate LLC",
    industry: "Indian Green Coffee Sourcing",
    metadataThirdLabel: "Delivery",
    metadataThirdValue: "2-Phase Rescue & Rebuild",
    highlights: [
      "Zero-data-loss DNS transfer",
      "No legacy logins required",
      "Phase 2 full site rebuild",
    ],
    cardOutcomes: [
      { icon: ShieldCheck, label: "Credential-free DNS rescue" },
      { icon: DatabaseZap, label: "Zero data loss" },
      { icon: Layers3, label: "Full structure rebuild" },
    ],
    ctaCaption:
      "Stabilized live domain routing first, then re-engineered the entire site structure for global coffee buyers.",
    solutionBadge: "★ 2-Phase Rescue & Rebuild",
    bottlenecks: [
      {
        title: "Split GoDaddy & external hosting with lost logins",
        detail:
          "The domain sat on GoDaddy while hosting lived elsewhere, and nobody on the team held the original account credentials.",
      },
      {
        title: "High risk of data loss during migration",
        detail:
          "Moving DNS without full zone access risked breaking live site routing, business records, and historical assets.",
      },
      {
        title: "Legacy website structure lacked buyer clarity",
        detail:
          "Once stabilized, the existing site structure needed a full ground-up rebuild to present Orchard Gate's sourcing capabilities credibly.",
      },
    ],
    solutions: [
      {
        title: "Phase 1 — Safe DNS Transfer Without Old Credentials",
        detail:
          "Audited live DNS records and external host dependencies, established a verified transfer path from GoDaddy without the old account logins, and completed the move with zero data loss.",
      },
      {
        title: "Phase 2 — Complete Website Structure Rebuild",
        detail:
          "Rebuilt the entire website architecture and UI from scratch — covering Commercial & Specialty sourcing, an interactive India coffee-belt atlas, promoter proof points, a 4-step supply workflow, and a structured buyer requirements form.",
      },
    ],
    metrics: [
      {
        value: "0",
        label: "Data Lost in Migration",
        detail:
          "Safe DNS transfer completed across GoDaddy and external hosting with full continuity.",
        accent: "primary",
      },
      {
        value: "2 Phases",
        label: "Rescue Then Rebuild",
        detail:
          "Phase 1 secured DNS and hosting stability before Phase 2 rebuilt the full site structure.",
        accent: "secondary",
      },
      {
        value: "6",
        label: "Core Pages & Modules",
        detail:
          "Hero, supply catalog, India origins atlas, credibility, process, and buyer intake.",
        accent: "primary",
      },
    ],
    keyFeatures: [
      {
        icon: ShieldCheck,
        label: "Credential-Free DNS Recovery",
        description:
          "Mapped and verified live DNS zones across GoDaddy and external hosting when legacy logins were unavailable.",
      },
      {
        icon: DatabaseZap,
        label: "Zero-Data-Loss Transfer",
        description:
          "Completed the full DNS transition while preserving every live record, asset, and operational endpoint.",
      },
      {
        icon: Layers3,
        label: "Full Phase 2 Structure Rebuild",
        description:
          "Re-architected navigation, section hierarchy, and editorial typography tailored for international B2B buyers.",
      },
      {
        icon: Compass,
        label: "Interactive India Coffee Belt Atlas",
        description:
          "Showcases six Indian coffee-growing regions from Karnataka and Kerala to Araku Valley, Odisha, and North East India.",
      },
      {
        icon: Globe,
        label: "Commercial, Specialty & Flexible Supply",
        description:
          "Structured product breakdown with species, processing methods, grade profiles, and FCL/LCL volume details.",
      },
      {
        icon: FileText,
        label: "Structured Buyer Requirements Flow",
        description:
          "Multi-section inquiry form capturing buyer type, coffee interest, and sample requests for 1-day desk follow-up.",
      },
    ],
    servicesProvided: [
      "DNS Audit & Recovery",
      "Zero-Data-Loss Migration",
      "Full Website Structure Rebuild",
      "Editorial UI/UX Design",
      "Interactive Origin Atlas",
      "Buyer Inquiry Engineering",
    ],
    gallerySubtitle:
      "Phase 2 website structure rebuilt end-to-end across core buyer journeys.",
    gallery: [
      {
        src: "/images/projects/orchard-gate/01-hero.png",
        alt: "Orchard Gate LLC homepage hero showcasing Indian coffee sourcing for global buyers",
        title: "Homepage Hero & Key Proof Metrics",
        caption:
          "Rebuilt above-the-fold layout highlighting 25+ years promoter experience, $40M+ group turnover, and 6 coffee-growing regions.",
      },
      {
        src: "/images/projects/orchard-gate/02-what-we-supply.png",
        alt: "Orchard Gate LLC What We Supply section with Commercial, Specialty, and Flexible Sourcing columns",
        title: "What We Supply — Sourcing Programs",
        caption:
          "Structured three-column breakdown for Commercial Coffee, Specialty Coffee, and Flexible Sourcing with specification tables.",
      },
      {
        src: "/images/projects/orchard-gate/03-origins-map.png",
        alt: "Orchard Gate LLC Sourced Across India origins atlas map and regional list",
        title: "Sourced Across India — Origin Atlas",
        caption:
          "Custom India coffee-belt map paired with an indexed regional directory across six sourcing zones.",
      },
      {
        src: "/images/projects/orchard-gate/04-why-orchard-gate.png",
        alt: "Orchard Gate LLC Why Orchard Gate dark forest green section highlighting 25+ years experience",
        title: "Structured Sourcing & Operational Backing",
        caption:
          "Dedicated credibility band presenting origin-side sourcing and coordinated global buyer support.",
      },
      {
        src: "/images/projects/orchard-gate/05-sourcing-process.png",
        alt: "Orchard Gate LLC 4-step process from Brief and Curation to Samples and Supply",
        title: "4-Step Buyer Process",
        caption:
          "Clear progression from Brief and Curation through Sample Evaluation to end-to-end Supply coordination.",
      },
      {
        src: "/images/projects/orchard-gate/06-contact-requirements.png",
        alt: "Orchard Gate LLC Share your requirements multi-section buyer contact form",
        title: "Buyer Requirements Intake Form",
        caption:
          "Guided multi-step inquiry layout capturing basic details, buyer type, coffee interest, and program specifications.",
      },
    ],
    modalFooter: {
      title: "Need a zero-loss site migration or full website rebuild?",
      description:
        "Whether you are locked out of legacy DNS or ready for a complete Phase 2 rebuild, we plan the safest path.",
    },
  },
];

export const featuredProject = featuredProjects[0];


export const faqs = [
  {
    question: "How much does a project cost?",
    answer:
      "Most projects depend on scope, integrations, and launch timeline. After the discovery call, we share a clear estimate with milestones and assumptions.",
  },
  {
    question: "How long does development take?",
    answer:
      "Focused MVPs often take 4 to 8 weeks. Larger platforms usually move in phased releases so value reaches users earlier.",
  },
  {
    question: "Do you provide support after launch?",
    answer:
      "Yes. We provide maintenance, monitoring support, performance improvements, and product iteration after the first release.",
  },
  {
    question: "Can AI be integrated into existing software?",
    answer:
      "Yes. We can add AI workflows to existing systems through APIs, retrieval pipelines, automations, and guarded human-review flows.",
  },
  {
    question: "How do we start working together?",
    answer:
      "Start with the consultation form. We will reply within 24 hours with a few useful questions and a suggested next step.",
  },
];
