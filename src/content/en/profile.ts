import { AboutSectionData, HowSectionData, FooterData } from "@/types/profile";

export const aboutEn: AboutSectionData = {
  eyebrow: "About",
  title: "Design with intention.",
  p1: "I'm a product designer focused on UX/UI. Before designing, I take the time to understand the problem, the context, and the people affected.",
  p2: "I work at the intersection of research, structure, and interaction to build products with clear value, functional products designed for real-world use. I'm especially interested in reducing complexity, improving decision-making, and creating experiences that generate value for both users and businesses.",
  p3: "I've collaborated with cross-functional teams across B2B and B2C digital products, contributing from research and user flows to prototyping, design systems, and usability validation. I enjoy working collaboratively, iterating quickly, and turning complex problems into scalable and intuitive solutions.",
  tabs: {
    exp: "Experience",
    edu: "Education",
    skills: "Skills",
    tools: "Tools",
    labels: {
      responsibilities: "Responsibilities",
      achievements: "Achievements",
      tools: "Tools",
      extra: "Additional info",
    },
    expItems: [
      {
        role: "UX/UI Designer",
        company: "Freelance",
        period: "May 2026 — Jun 2026",
        responsibilities: [
          "Defined information architecture and end-to-end user flows for a fintech MVP.",
          "Designed wireframes, interactive prototypes, and high-fidelity interfaces in Figma using a scalable design system.",
          "Worked closely with stakeholders and engineers to ensure design feasibility and a smooth development handoff.",
        ],
      },
      {
        role: "UX/UI Designer",
        company: "Grupo Digital Bank",
        period: "Nov 2024 — Feb 2026",
        responsibilities: [
          "Defined end-to-end interaction journeys and flows for fintech web and mobile products, prioritising clarity and efficiency at every user decision point.",
          "Conducted user research and testing to validate and iterate.",
          "Designed hi-fi prototypes aligned to business and user needs.",
          "Created consistent design systems aligned with the client's brand identity.",
          "Collaborated with cross-functional teams in Agile environments.",
        ],
      },
      {
        role: "UX/UI Designer",
        company: "Grupo Fesa S.A",
        period: "Oct 2024 — Dec 2024",
        responsibilities: [
          "Defined the information architecture of missing modules.",
          "Designed flows and prototypes applying and scaling the design system.",
          "Coordinated with stakeholders and development to ensure technical feasibility before handoff.",
        ],
      },
      {
        role: "Designer",
        company: "Banco de Bogotá",
        period: "Aug 2023 — Aug 2024",
        responsibilities: [
          "Redesigned flows to improve efficiency in operational processes.",
          "Optimised existing interfaces based on usability principles and user feedback.",
          "Managed communications and redesign of the internal web platform.",
        ],
      },
    ],
    eduItems: [
      { role: "Google UX Design Certificate", company: "Google", period: "2025", desc: "" },
      { role: "B.Sc. Industrial Design", company: "Universidad Nacional de Colombia", period: "2025", desc: "" },
    ],
    skillItems: [
      "Product definition",
      "Data analysis",
      "UX research",
      "Information architecture",
      "UX flows",
      "Wireframes",
      "Hi-fi prototyping",
      "Design Systems",
      "Usability testing",
    ],
    toolItems: [
      "Figma",
      "Sketch",
      "Adobe XD",
      "Photoshop",
      "Illustrator",
      "InDesign",
      "Maze",
      "Jira",
      "Miro",
      "Hotjar",
      "Lovable",
      "Gemini",
      "ChatGPT",
      "Antigravity",
      "Claude",
    ],
  },
};

export const howEn: HowSectionData = {
  eyebrow: "How I work",
  title: "Three principles.",
  items: [
    { title: "Understand before designing", desc: "Research, context and conversations with real people before touching Figma." },
    { title: "Design to generate value", desc: "Decisions aligned with business, user and technical feasibility." },
    { title: "Build to scale", desc: "Systems the team can maintain and evolve without friction." },
  ],
};

export const footerEn: FooterData = {
  title: "Got a project in mind?",
  titleAccent: "Let's talk.",
  sub: "Available for freelance projects and remote positions.",
  email: "vahernandezb.es@gmail.com",
  linkedin: "LinkedIn",
  phone: "+34 641 11 44 81",
  rights: "All rights reserved.",
};
