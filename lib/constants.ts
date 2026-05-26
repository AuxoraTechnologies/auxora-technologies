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
    title: "AI-Assisted Development",
    description:
      "Cursor and modern AI coding tools accelerate how we design, build, and ship — not AI features inside every product.",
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
    title: "AI Strategy & Tooling",
    description:
      "Choosing when and how to use AI in development workflows — practical acceleration, not buzzword-driven builds.",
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
    title: "AI-Assisted Development",
    description:
      "Tools like Cursor accelerate ideation, prototyping, and production-ready code — faster builds, same product focus.",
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
      "Next.js, cloud-native architecture, and modern tooling — with AI-assisted workflows where they add speed.",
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
    href: "https://cicotracker.com",
    domain: "cicotracker.com",
    variant: "cico" as const,
  },
  {
    name: "852 Rooms",
    tagline: "Hong Kong Flatshare Platform",
    description:
      "A Hong Kong-focused flatshare and room-finding platform built around localized discovery, MTR-based search, and modern marketplace UX.",
    themes: ["Marketplaces", "Local discovery", "Product-led UX"],
    gradient: "from-violet-500/30 via-blue-500/20 to-cyan-500/30",
    accent: "violet",
    href: "https://852rooms.com",
    domain: "852rooms.com",
    variant: "rooms" as const,
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Identify Opportunities",
    description:
      "Spot gaps in markets where well-built software can create genuine value.",
  },
  {
    step: "02",
    title: "Prototype with AI-Assisted Development",
    description:
      "Rapid prototyping with tools like Cursor and modern AI workflows — from concept to working software in days.",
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
