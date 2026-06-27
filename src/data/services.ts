export type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  deliverables: string[];
};

export const services: Service[] = [
  {
    id: "cloud-architecture",
    title: "Cloud Architecture",
    description:
      "Design scalable, secure cloud foundations on AWS, Azure, and GCP — from landing zones to multi-region deployments.",
    icon: "cloud",
    features: [
      "Cloud migration strategy",
      "Well-Architected reviews",
      "Cost optimization",
      "Disaster recovery planning",
    ],
    deliverables: [
      "Architecture blueprints",
      "Migration roadmap",
      "Security baseline documentation",
    ],
  },
  {
    id: "devops-platform",
    title: "DevOps & Platform Engineering",
    description:
      "Build internal developer platforms, CI/CD pipelines, and observability stacks that accelerate delivery.",
    icon: "git-branch",
    features: [
      "CI/CD pipeline design",
      "Infrastructure as Code",
      "Kubernetes & container orchestration",
      "SRE practices",
    ],
    deliverables: [
      "Platform reference architecture",
      "Pipeline templates",
      "Runbooks & playbooks",
    ],
  },
  {
    id: "security-compliance",
    title: "Security & Compliance",
    description:
      "Embed security into architecture and operations with zero-trust principles and compliance frameworks.",
    icon: "shield",
    features: [
      "Security assessments",
      "SOC 2 / ISO 27001 readiness",
      "Identity & access management",
      "Threat modeling",
    ],
    deliverables: [
      "Security gap analysis",
      "Compliance roadmap",
      "Policy templates",
    ],
  },
  {
    id: "data-analytics",
    title: "Data & Analytics",
    description:
      "Modernize data platforms with lakehouse architectures, real-time pipelines, and self-service analytics.",
    icon: "database",
    features: [
      "Data platform design",
      "ETL/ELT pipeline architecture",
      "BI & dashboard strategy",
      "Data governance",
    ],
    deliverables: [
      "Data architecture diagram",
      "Pipeline specifications",
      "Governance framework",
    ],
  },
  {
    id: "digital-transformation",
    title: "Digital Transformation",
    description:
      "Guide organizations through technology modernization with clear roadmaps and measurable outcomes.",
    icon: "sparkles",
    features: [
      "Technology assessment",
      "Vendor evaluation",
      "Change management support",
      "Executive advisory",
    ],
    deliverables: [
      "Transformation roadmap",
      "Business case analysis",
      "Stakeholder workshops",
    ],
  },
  {
    id: "technical-leadership",
    title: "Fractional CTO / Technical Leadership",
    description:
      "Provide strategic technical leadership without the full-time commitment — ideal for growing teams.",
    icon: "users",
    features: [
      "Architecture governance",
      "Team mentoring",
      "Technical hiring support",
      "Board & investor reporting",
    ],
    deliverables: [
      "Quarterly technology reviews",
      "Engineering KPI dashboards",
      "Strategic recommendations",
    ],
  },
];
