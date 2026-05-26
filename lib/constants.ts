export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Products", href: "#products" },
  { label: "Process", href: "#process" },
  { label: "Vision", href: "#vision" },
  { label: "Founder", href: "#founder" },
] as const;

export const CAPABILITIES = [
  {
    title: "AI-Native Development",
    description:
      "Cursor, generative AI coding workflows, and accelerated shipping — building software at the speed of thought.",
    icon: "code" as const,
    gradient: "from-cyan-500/20 to-blue-600/10",
  },
  {
    title: "Product Experimentation",
    description:
      "Rapid MVPs, iterative testing, and continuous learning — validating ideas before scaling investment.",
    icon: "flask" as const,
    gradient: "from-violet-500/20 to-purple-600/10",
  },
  {
    title: "AI Strategy & Enablement",
    description:
      "Understanding how AI integrates into real user workflows — not hype, but practical transformation.",
    icon: "brain" as const,
    gradient: "from-blue-500/20 to-cyan-600/10",
  },
  {
    title: "Venture Building",
    description:
      "Turning ideas into real-world products — from concept to deployment with relentless execution.",
    icon: "rocket" as const,
    gradient: "from-indigo-500/20 to-violet-600/10",
  },
] as const;

export const ABOUT_PILLARS = [
  {
    title: "AI-Enhanced Development",
    description:
      "Generative AI accelerates every stage — from ideation to production-ready code.",
    icon: "sparkles" as const,
  },
  {
    title: "Rapid Experimentation",
    description:
      "Ship fast, learn faster. Test hypotheses in the real world, not in slide decks.",
    icon: "zap" as const,
  },
  {
    title: "Modern Engineering",
    description:
      "Next.js, cloud-native architecture, and AI-native tooling for scalable products.",
    icon: "layers" as const,
  },
  {
    title: "Venture Building",
    description:
      "From zero to one — launching software ventures that solve real problems.",
    icon: "target" as const,
  },
] as const;

export const PRODUCTS = [
  {
    name: "CICO",
    tagline: "Group Fitness Tracker",
    description:
      "A social fitness accountability platform designed to make exercise more engaging through check-ins, group competition, and shared progress.",
    themes: ["Social accountability", "Gamification", "Habit formation"],
    gradient: "from-emerald-500/30 via-cyan-500/20 to-blue-600/30",
    accent: "emerald",
  },
  {
    name: "852 Rooms",
    tagline: "Hong Kong Flatshare Platform",
    description:
      "A Hong Kong-focused flatshare and room-finding platform built around localized discovery, MTR-based search, and modern marketplace UX.",
    themes: ["Marketplaces", "Local discovery", "Product-led UX"],
    gradient: "from-violet-500/30 via-blue-500/20 to-cyan-500/30",
    accent: "violet",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Identify Opportunities",
    description:
      "Spot gaps in markets where AI-native products can create genuine value.",
  },
  {
    step: "02",
    title: "Build AI-Native Prototypes",
    description:
      "Rapid prototyping with generative AI workflows — from concept to working software in days.",
  },
  {
    step: "03",
    title: "Launch Real-World Products",
    description:
      "Deploy to production. Real users, real feedback, real impact.",
  },
  {
    step: "04",
    title: "Learn from Users",
    description:
      "Data-driven iteration. Every launch is a learning opportunity.",
  },
  {
    step: "05",
    title: "Scale What Works",
    description:
      "Double down on traction. Expand features, grow users, build momentum.",
  },
] as const;
