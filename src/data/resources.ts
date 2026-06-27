export type Resource = {
  id: string;
  title: string;
  description: string;
  type: "guide" | "template" | "tool" | "checklist" | "video" | "course";
  category: string;
  tags: string[];
  link: string;
  free: boolean;
};

export const resources: Resource[] = [
  {
    id: "cloud-migration-guide",
    title: "The Complete Cloud Migration Guide",
    description:
      "A 40-page guide covering the 6 Rs framework, TCO analysis, migration planning, and common pitfalls to avoid.",
    type: "guide",
    category: "Cloud",
    tags: ["migration", "AWS", "Azure", "planning"],
    link: "#",
    free: true,
  },
  {
    id: "terraform-modules",
    title: "Production Terraform Module Collection",
    description:
      "Reusable Terraform modules for VPC, EKS, RDS, and common AWS patterns with security best practices baked in.",
    type: "template",
    category: "Infrastructure",
    tags: ["terraform", "IaC", "AWS", "modules"],
    link: "#",
    free: true,
  },
  {
    id: "architecture-review-checklist",
    title: "Architecture Review Checklist",
    description:
      "A comprehensive checklist for conducting technical architecture reviews covering scalability, security, and operability.",
    type: "checklist",
    category: "Architecture",
    tags: ["review", "best-practices", "design"],
    link: "#",
    free: true,
  },
  {
    id: "k8s-troubleshooting",
    title: "Kubernetes Troubleshooting Flowchart",
    description:
      "Visual flowchart for diagnosing common Kubernetes issues — pod crashes, networking, storage, and scheduling problems.",
    type: "tool",
    category: "DevOps",
    tags: ["kubernetes", "troubleshooting", "debugging"],
    link: "#",
    free: true,
  },
  {
    id: "soc2-starter-kit",
    title: "SOC 2 Starter Kit for Startups",
    description:
      "Policy templates, control mappings, and evidence collection spreadsheets to kickstart your SOC 2 journey.",
    type: "template",
    category: "Security",
    tags: ["SOC2", "compliance", "security", "startup"],
    link: "#",
    free: false,
  },
  {
    id: "data-modeling-workshop",
    title: "Data Modeling Workshop Recording",
    description:
      "90-minute workshop recording covering dimensional modeling, data vault, and modern lakehouse patterns with live examples.",
    type: "video",
    category: "Data",
    tags: ["data-modeling", "workshop", "lakehouse"],
    link: "#",
    free: true,
  },
  {
    id: "platform-engineering-course",
    title: "Platform Engineering Fundamentals",
    description:
      "Self-paced course covering IDP design, developer experience metrics, and building internal platforms that teams actually use.",
    type: "course",
    category: "DevOps",
    tags: ["platform-engineering", "IDP", "developer-experience"],
    link: "#",
    free: false,
  },
  {
    id: "cost-optimization-tool",
    title: "Cloud Cost Optimization Calculator",
    description:
      "Interactive spreadsheet to analyze cloud spend, identify savings opportunities, and model reserved instance strategies.",
    type: "tool",
    category: "Cloud",
    tags: ["FinOps", "cost-optimization", "AWS"],
    link: "#",
    free: true,
  },
  {
    id: "api-design-guide",
    title: "REST & GraphQL API Design Guide",
    description:
      "Best practices for designing APIs that are intuitive, versioned, documented, and built for long-term maintainability.",
    type: "guide",
    category: "Architecture",
    tags: ["API", "REST", "GraphQL", "design"],
    link: "#",
    free: true,
  },
  {
    id: "incident-response-playbook",
    title: "Incident Response Playbook Template",
    description:
      "Structured playbook template for defining severity levels, escalation paths, communication templates, and post-mortem processes.",
    type: "template",
    category: "DevOps",
    tags: ["SRE", "incident-response", "on-call"],
    link: "#",
    free: true,
  },
];
