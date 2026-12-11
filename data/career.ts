export type Stat = { to: number; prefix?: string; suffix?: string; label: string };

type Entry = {
  id: string;
  title: string;
  when: string;
  stack: string[];
  summary: string;
  stats: Stat[];
  // Your own words on what happened and why. Shown under the stats when filled in.
  story?: string;
};

export type Role = Entry & {
  org: string;
  orgUrl?: string;
  // e.g. [{ name: "Prof. Jane Doe", url: "https://..." }]
  advisors?: { name: string; url?: string }[];
};
export type Project = Entry & { tagline: string; images?: string[] };

// Most recent first. Ongoing roles go on top.
export const roles: Role[] = [
  {
    id: "uoft-research",
    title: "Undergraduate Researcher",
    org: "DGP Lab, University of Toronto",
    orgUrl: "https://www.dgp.toronto.edu/",
    advisors: [],
    when: "Jan 2026 – Present",
    stack: ["Python", "3D mesh geometry", "Classification"],
    summary:
      "Procedural graphics for flood visualization along Black Creek: a pipeline that segments 3D tiles of the floodplain into ground, trees and buildings. We’re also modelling an alternative to the City’s flood plan that aims to protect homes while removing less habitat.",
    stats: [{ to: 300, suffix: "+", label: "3D tiles segmented" }],
  },
  {
    id: "citi",
    title: "Software Engineer",
    org: "Citi Bank",
    when: "May – Aug 2026",
    stack: ["Python", "SQL", "MCP", "pgvector", "Databricks", "Angular"],
    summary:
      "Built an agentic system for root-cause analysis of anomalies in financial trade data, a query router that spreads load across data platforms, and a subscriptions page for an internal data request platform.",
    stats: [
      { to: 60, suffix: "%", label: "faster root-cause analysis" },
      { to: 15, suffix: "%", label: "less cluster contention" },
      { to: 10000, suffix: "+", label: "employees on the platform" },
    ],
  },
  {
    id: "munich-re",
    title: "Software Engineering Co-op, Global IT",
    org: "Munich Re",
    when: "Jan – Apr 2026",
    stack: ["C#", ".NET", "SQL", "XML"],
    summary:
      "Added traceability for underwriting decisions in a C#/.NET service and built SQL analytics to monitor insurance application performance.",
    stats: [{ to: 120, suffix: "+", label: "hours saved per year" }],
  },
  {
    id: "city-of-toronto",
    title: "Technology Trainee",
    org: "City of Toronto",
    when: "May – Aug 2025",
    stack: ["StencilJS", "CoreJS", "Microfrontends"],
    summary:
      "Built reusable UI components for the City’s internal web framework, enabling microfrontends.",
    stats: [],
  },
];

// Most recent first. Add screenshots to /public/projects and list them in `images`,
// e.g. images: ["/projects/period-purse-1.png", "/projects/period-purse-2.png"]
export const projects: Project[] = [
  {
    id: "period-purse",
    title: "The Period Purse",
    tagline: "Project Lead · menstrual cycle tracking app for a non-profit",
    when: "Sept 2026 – Present",
    stack: ["React Native", "Node.js"],
    summary:
      "Leading a team of 8 building a menstrual cycle tracking app with a non-profit, from architecture to coordination.",
    stats: [{ to: 8, label: "developers on the team" }],
    images: [],
  },
  {
    id: "bye-bye-bias",
    title: "Bye Bye Bias",
    tagline: "Partnered with Cash App · dashboard for bias in model training data",
    when: "Sept – Dec 2024",
    stack: ["Django", "React", "TypeScript", "Jest"],
    summary:
      "A dashboard that quantifies and visualizes bias in model training datasets, built with mentorship from Cash App engineers.",
    stats: [
      { to: 80, suffix: "%+", label: "frontend test coverage" },
      { to: 6, label: "developers on the team" },
    ],
    images: [],
  },
];
