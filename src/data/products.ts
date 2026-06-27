export type Product = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  pricing: string;
  status: "available" | "coming-soon" | "beta";
  category: string;
};

export const products: Product[] = [
  {
    id: "cloud-readiness-kit",
    title: "Cloud Readiness Assessment Kit",
    tagline: "Evaluate your organization's cloud maturity in days, not months",
    description:
      "A comprehensive toolkit with assessment frameworks, scoring rubrics, and executive report templates to evaluate cloud readiness across people, process, and technology.",
    features: [
      "50+ assessment criteria across 8 domains",
      "Automated scoring and gap analysis",
      "Executive-ready report templates",
      "Industry benchmark comparisons",
    ],
    pricing: "From $499",
    status: "available",
    category: "Assessment Tools",
  },
  {
    id: "architecture-templates",
    title: "Reference Architecture Library",
    tagline: "Production-tested blueprints for common patterns",
    description:
      "A curated collection of architecture diagrams, Terraform modules, and design documents for microservices, data platforms, and cloud landing zones.",
    features: [
      "20+ reference architectures",
      "Editable diagram templates (draw.io, Lucidchart)",
      "Terraform starter modules",
      "Architecture decision records (ADRs)",
    ],
    pricing: "From $299",
    status: "available",
    category: "Templates",
  },
  {
    id: "devops-playbook",
    title: "DevOps Transformation Playbook",
    tagline: "Step-by-step guide to building a world-class platform team",
    description:
      "A practical playbook covering platform engineering practices, CI/CD patterns, observability setup, and organizational change management.",
    features: [
      "12-week transformation roadmap",
      "Pipeline templates for major CI/CD tools",
      "SRE runbook templates",
      "Team structure & hiring guides",
    ],
    pricing: "From $199",
    status: "available",
    category: "Guides",
  },
  {
    id: "security-checklist",
    title: "Cloud Security Checklist Pro",
    tagline: "Automated security posture assessment for cloud environments",
    description:
      "Interactive checklists mapped to CIS benchmarks, NIST frameworks, and cloud provider best practices with remediation guidance.",
    features: [
      "500+ security controls",
      "Multi-cloud coverage (AWS, Azure, GCP)",
      "Priority-based remediation roadmap",
      "Compliance mapping (SOC 2, ISO 27001)",
    ],
    pricing: "From $399",
    status: "beta",
    category: "Security",
  },
  {
    id: "data-platform-starter",
    title: "Modern Data Platform Starter",
    tagline: "Launch your data platform with battle-tested components",
    description:
      "Infrastructure templates and pipeline code for building a medallion architecture data platform with ingestion, transformation, and serving layers.",
    features: [
      "dbt project templates",
      "Airflow DAG examples",
      "Data quality test suites",
      "Governance policy templates",
    ],
    pricing: "Coming Soon",
    status: "coming-soon",
    category: "Templates",
  },
  {
    id: "consulting-retainer",
    title: "Advisory Retainer Portal",
    tagline: "Ongoing strategic guidance with structured engagement",
    description:
      "A subscription-based advisory service with monthly strategy sessions, async Q&A access, architecture reviews, and priority support.",
    features: [
      "Monthly strategy sessions",
      "Unlimited async advisory",
      "Quarterly architecture reviews",
      "Priority email & Slack support",
    ],
    pricing: "From $3,000/mo",
    status: "available",
    category: "Services",
  },
];
