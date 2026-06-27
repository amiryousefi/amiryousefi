export type Project = {
  id: string;
  title: string;
  client: string;
  industry: string;
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
  year: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    id: "enterprise-cloud-migration",
    title: "Enterprise Cloud Migration",
    client: "Fortune 500 Retailer",
    industry: "Retail",
    description:
      "Led a multi-year cloud migration moving 200+ workloads from on-premises to AWS with zero downtime.",
    challenge:
      "Legacy monoliths, tight compliance requirements, and a hard deadline for data center exit.",
    solution:
      "Designed a phased migration strategy using the 6 Rs framework, containerized critical services, and built automated cutover playbooks.",
    results: [
      "40% infrastructure cost reduction",
      "99.99% uptime during migration",
      "Migration completed 3 months ahead of schedule",
    ],
    technologies: ["AWS", "Terraform", "Kubernetes", "Datadog"],
    year: "2024",
    featured: true,
  },
  {
    id: "fintech-platform-modernization",
    title: "FinTech Platform Modernization",
    client: "Series B Payment Startup",
    industry: "Financial Services",
    description:
      "Re-architected a payment processing platform to handle 10x transaction volume with sub-100ms latency.",
    challenge:
      "Monolithic architecture hitting scaling limits during rapid growth phase.",
    solution:
      "Decomposed into event-driven microservices with CQRS patterns, implemented real-time fraud detection pipeline.",
    results: [
      "10x throughput increase",
      "P99 latency reduced from 800ms to 85ms",
      "SOC 2 Type II certification achieved",
    ],
    technologies: ["Go", "Kafka", "PostgreSQL", "Redis", "GCP"],
    year: "2023",
    featured: true,
  },
  {
    id: "healthcare-data-platform",
    title: "Healthcare Data Platform",
    client: "Regional Health Network",
    industry: "Healthcare",
    description:
      "Built a HIPAA-compliant data lakehouse enabling unified analytics across 15 hospital systems.",
    challenge:
      "Siloed patient data across legacy EHR systems with strict privacy regulations.",
    solution:
      "Implemented a medallion architecture with de-identification pipelines and role-based access controls.",
    results: [
      "Unified 50TB of clinical data",
      "Analytics delivery time reduced from weeks to hours",
      "Full HIPAA compliance maintained",
    ],
    technologies: ["Databricks", "Azure", "dbt", "Power BI"],
    year: "2023",
    featured: true,
  },
  {
    id: "devops-transformation",
    title: "DevOps Transformation",
    client: "SaaS Company (500 employees)",
    industry: "Technology",
    description:
      "Established platform engineering practice reducing deployment frequency from monthly to multiple times daily.",
    challenge:
      "Manual deployments, siloed teams, and 4-hour mean time to recovery.",
    solution:
      "Built an internal developer platform with GitOps workflows, automated testing gates, and comprehensive observability.",
    results: [
      "Deployment frequency: 30x increase",
      "MTTR reduced from 4 hours to 15 minutes",
      "Developer satisfaction score up 45%",
    ],
    technologies: ["GitHub Actions", "ArgoCD", "Terraform", "Grafana"],
    year: "2022",
    featured: false,
  },
  {
    id: "iot-manufacturing",
    title: "IoT Manufacturing Analytics",
    client: "Industrial Equipment Manufacturer",
    industry: "Manufacturing",
    description:
      "Deployed edge-to-cloud IoT platform for predictive maintenance across 200 factory floor sensors.",
    challenge:
      "Unplanned downtime costing $2M annually with no visibility into equipment health.",
    solution:
      "Edge computing nodes with ML inference, centralized time-series database, and predictive alerting dashboard.",
    results: [
      "35% reduction in unplanned downtime",
      "$1.4M annual savings",
      "Predictive accuracy of 92%",
    ],
    technologies: ["AWS IoT", "TimescaleDB", "Python", "React"],
    year: "2022",
    featured: false,
  },
  {
    id: "zero-trust-security",
    title: "Zero Trust Security Implementation",
    client: "Global Logistics Company",
    industry: "Logistics",
    description:
      "Implemented zero-trust network architecture across 40 offices and 5,000 remote workers.",
    challenge:
      "Perimeter-based security failing against modern threat landscape after a security incident.",
    solution:
      "Deployed identity-centric access with MFA, micro-segmentation, and continuous device posture assessment.",
    results: [
      "Security incidents reduced by 78%",
      "Zero successful breaches post-implementation",
      "Compliance audit passed with zero findings",
    ],
    technologies: ["Okta", "Zscaler", "CrowdStrike", "Splunk"],
    year: "2021",
    featured: false,
  },
];
