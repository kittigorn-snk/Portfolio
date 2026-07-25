export type Project = {
  slug: string;
  title: string;
  description: string;
  summary: string;
  tags: string[];
  year: string;
  role: string;
  featured: boolean;
  /** Placeholder gradient until real project imagery is added */
  imageTone: "forest" | "slate" | "sand" | "ink";
  process: {
    challenge: string;
    approach: string;
    outcome: string;
  };
};

export const projects: Project[] = [
  {
    slug: "design-system-foundation",
    title: "Design System Foundation",
    description:
      "A scalable token architecture and component library that unified product UI across web platforms.",
    summary:
      "Led the creation of a cross-team design system—tokens, documentation, and coded components—reducing UI inconsistency and speeding delivery.",
    tags: ["Design System", "Tokens", "React"],
    year: "2025",
    role: "Design Engineer",
    featured: true,
    imageTone: "forest",
    process: {
      challenge:
        "Product surfaces had drifted visually and technically, making every feature release slower and harder to QA.",
      approach:
        "Mapped semantic tokens first, then rebuilt core primitives with clear ownership between design and engineering.",
      outcome:
        "Shipped a shared library adopted by three product teams, with documented contribution guidelines and CI visual checks.",
    },
  },
  {
    slug: "component-governance",
    title: "Component Governance Model",
    description:
      "A contribution and review model that kept the system healthy as more teams started shipping with it.",
    summary:
      "Designed the operating model around the system—intake, review, versioning—so growth didn't mean entropy.",
    tags: ["Governance", "Process", "Documentation"],
    year: "2025",
    role: "UX/UI Designer",
    featured: true,
    imageTone: "slate",
    process: {
      challenge:
        "Without clear ownership, teams forked patterns instead of extending the system.",
      approach:
        "Introduced lightweight RFCs, usage analytics, and a staged promotion path from experiment → stable.",
      outcome:
        "Contribution volume increased while one-off variants decreased—measured via design debt audits.",
    },
  },
  {
    slug: "accessible-forms-kit",
    title: "Accessible Forms Kit",
    description:
      "An inclusive form pattern library covering validation, errors, and assistive technology edge cases.",
    summary:
      "Partnered with engineering to ship form primitives that meet WCAG AA and feel calm under pressure.",
    tags: ["Accessibility", "Forms", "Patterns"],
    year: "2024",
    role: "Design Engineer",
    featured: true,
    imageTone: "ink",
    process: {
      challenge:
        "Forms were the highest source of support tickets and accessibility regressions.",
      approach:
        "Audited existing flows, defined a state matrix, and prototype-tested with keyboard and screen reader users.",
      outcome:
        "Cut form-related accessibility defects and established reusable patterns for complex multi-step flows.",
    },
  },
  {
    slug: "design-ops-playbook",
    title: "Design Ops Playbook",
    description:
      "Internal playbook covering critique rituals, handoff quality, and design quality bars.",
    summary:
      "Codified how the design org collaborates—so craft standards scale with the team, not tribal knowledge.",
    tags: ["Design Ops", "Craft", "Team"],
    year: "2024",
    role: "UX/UI Designer",
    featured: false,
    imageTone: "sand",
    process: {
      challenge:
        "Onboarding new designers took too long; quality expectations lived in people's heads.",
      approach:
        "Interviewed the team, distilled norms into a living playbook, and embedded it into rituals.",
      outcome:
        "Faster onboarding and more consistent critique outcomes across squads.",
    },
  },
];

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs() {
  return projects.map((project) => project.slug);
}
