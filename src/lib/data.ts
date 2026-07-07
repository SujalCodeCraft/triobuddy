import {
  Cloud,
  Code2,
  LayoutDashboard,
  LineChart,
  Link2,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";

export const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Why Us", href: "/why-choose-us" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const services = [
  {
    slug: "custom-software-development",
    icon: Code2,
    title: "Custom Software Development",
    description:
      "Bespoke, scalable applications engineered around your workflows — from internal tools to full products.",
    features: [
      "Requirements & architecture planning",
      "Scalable backend & API design",
      "Legacy system modernization",
    ],
  },
  {
    slug: "web-mobile-apps",
    icon: Smartphone,
    title: "Web & Mobile Apps",
    description:
      "Responsive web platforms and native/cross-platform mobile apps built for performance and polish.",
    features: [
      "Responsive web applications",
      "iOS, Android & cross-platform apps",
      "Design systems & component libraries",
    ],
  },
  {
    slug: "cloud-devops",
    icon: Cloud,
    title: "Cloud & DevOps",
    description:
      "Cloud architecture, CI/CD pipelines, and infrastructure automation on AWS, Azure, and GCP.",
    features: [
      "Cloud architecture & migration",
      "CI/CD pipeline setup",
      "Infrastructure as code & monitoring",
    ],
  },
  {
    slug: "ai-machine-learning",
    icon: Sparkles,
    title: "AI & Machine Learning",
    description:
      "Practical AI integrations — from LLM-powered features to predictive models trained on your data.",
    features: [
      "LLM & GenAI feature integration",
      "Predictive models & data pipelines",
      "AI workflow automation",
    ],
  },
  {
    slug: "blockchain-solutions",
    icon: Link2,
    title: "Blockchain Solutions",
    description:
      "Smart contracts, tokenization, and decentralized applications built with security-first engineering.",
    features: [
      "Smart contract development & audits",
      "Tokenization & wallet integrations",
      "Decentralized application (dApp) builds",
    ],
  },
  {
    slug: "ui-ux-design",
    icon: LayoutDashboard,
    title: "UI/UX Design",
    description:
      "Research-driven product design that turns complex workflows into clear, intuitive interfaces.",
    features: [
      "User research & journey mapping",
      "Wireframing & interactive prototypes",
      "Design systems",
    ],
  },
];

export const whyChooseUs = [
  {
    icon: Users,
    title: "Dedicated Engineering Teams",
    description: "Work with a consistent team that understands your product, not a rotating pool.",
  },
  {
    icon: ShieldCheck,
    title: "Security-First Delivery",
    description: "Secure coding practices and code review baked into every stage of delivery.",
  },
  {
    icon: LineChart,
    title: "Transparent Progress",
    description: "Regular demos, clear sprint goals, and direct access to the people building your product.",
  },
  {
    icon: Wrench,
    title: "Long-Term Support",
    description: "We stay engaged post-launch with maintenance, monitoring, and iterative improvements.",
  },
];

export const process = [
  {
    icon: Search,
    title: "Discovery & Strategy",
    description: "We map goals, users, and constraints to define a clear product roadmap.",
  },
  {
    icon: LayoutDashboard,
    title: "Design & Prototyping",
    description: "Wireframes and interactive prototypes validate the experience before code is written.",
  },
  {
    icon: Code2,
    title: "Development & QA",
    description: "Agile sprints with continuous testing keep quality high and timelines predictable.",
  },
  {
    icon: Cloud,
    title: "Deployment & Support",
    description: "We ship, monitor, and iterate — with ongoing support after launch.",
  },
];

export const values = [
  {
    icon: ShieldCheck,
    title: "Quality First",
    description: "Code review, testing, and security practices are part of every sprint, not an afterthought.",
  },
  {
    icon: Users,
    title: "Real Partnership",
    description: "We embed with your team, communicate directly, and treat your product goals as our own.",
  },
  {
    icon: LineChart,
    title: "Built to Scale",
    description: "We design systems and architectures that hold up as your product and user base grow.",
  },
  {
    icon: Wrench,
    title: "Long-Term Thinking",
    description: "We favor maintainable solutions over quick hacks, so your codebase stays healthy over time.",
  },
];

export const techStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "AWS",
  "Docker",
  "Kubernetes",
  "PostgreSQL",
  "MongoDB",
  "TensorFlow",
  "Solidity",
];
