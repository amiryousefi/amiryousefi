export type UseCase = {
  id: string;
  title: string;
  industry: string;
  problem: string;
  approach: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  relatedServices: string[];
};

export const useCases: UseCase[] = [
  {
    id: "scale-startup-infrastructure",
    title: "Scaling Startup Infrastructure for Hypergrowth",
    industry: "Technology",
    problem:
      "A fast-growing SaaS startup was experiencing weekly outages as user base grew 300% in six months. Manual infrastructure couldn't keep pace.",
    approach:
      "Implemented auto-scaling architecture, chaos engineering practices, and a platform team model to shift from reactive firefighting to proactive reliability.",
    outcome:
      "Achieved five-nines availability while reducing infrastructure spend through right-sizing and reserved capacity planning.",
    metrics: [
      { label: "Uptime", value: "99.999%" },
      { label: "Cost Reduction", value: "28%" },
      { label: "Deploy Frequency", value: "50/day" },
    ],
    relatedServices: ["cloud-architecture", "devops-platform"],
  },
  {
    id: "legacy-modernization",
    title: "Legacy System Modernization Without Disruption",
    industry: "Financial Services",
    problem:
      "A regional bank relied on a 20-year-old core banking system that blocked digital product launches and increased operational risk.",
    approach:
      "Applied the strangler fig pattern to incrementally extract capabilities into modern services while maintaining the legacy system as a data source.",
    outcome:
      "Launched mobile banking features in 6 months while the full modernization continues on a 3-year roadmap.",
    metrics: [
      { label: "Time to Market", value: "-70%" },
      { label: "System Incidents", value: "-60%" },
      { label: "Dev Velocity", value: "3x" },
    ],
    relatedServices: ["digital-transformation", "cloud-architecture"],
  },
  {
    id: "compliance-readiness",
    title: "SOC 2 Compliance in 90 Days",
    industry: "Healthcare Tech",
    problem:
      "A health-tech startup needed SOC 2 Type II certification to close enterprise deals but had no formal security program.",
    approach:
      "Built security controls mapped to SOC 2 trust criteria, automated evidence collection, and established ongoing compliance monitoring.",
    outcome:
      "Achieved SOC 2 Type II certification in 90 days, unlocking $2M in enterprise pipeline.",
    metrics: [
      { label: "Certification Time", value: "90 days" },
      { label: "Pipeline Unlocked", value: "$2M" },
      { label: "Controls Automated", value: "85%" },
    ],
    relatedServices: ["security-compliance", "devops-platform"],
  },
  {
    id: "data-driven-decisions",
    title: "Enabling Data-Driven Decision Making",
    industry: "E-Commerce",
    problem:
      "Marketing and product teams made decisions based on stale weekly reports, missing real-time trends and customer behavior shifts.",
    approach:
      "Built a real-time analytics platform with event streaming, self-service BI tools, and embedded analytics in operational workflows.",
    outcome:
      "Teams now access live dashboards and automated alerts, enabling same-day campaign optimization and inventory adjustments.",
    metrics: [
      { label: "Report Latency", value: "Real-time" },
      { label: "Revenue Impact", value: "+18%" },
      { label: "Analyst Productivity", value: "4x" },
    ],
    relatedServices: ["data-analytics", "cloud-architecture"],
  },
  {
    id: "merger-integration",
    title: "Post-Merger Technology Integration",
    industry: "Professional Services",
    problem:
      "Two merged consulting firms had incompatible technology stacks, duplicate systems, and conflicting security policies.",
    approach:
      "Conducted technology due diligence, created integration roadmap prioritizing quick wins, and established unified identity and collaboration platforms.",
    outcome:
      "Integrated core systems in 4 months with unified SSO, shared data platform, and consolidated vendor contracts saving $800K annually.",
    metrics: [
      { label: "Integration Time", value: "4 months" },
      { label: "Annual Savings", value: "$800K" },
      { label: "Systems Consolidated", value: "12 → 4" },
    ],
    relatedServices: ["digital-transformation", "technical-leadership"],
  },
  {
    id: "ai-readiness",
    title: "AI/ML Readiness Assessment & Roadmap",
    industry: "Manufacturing",
    problem:
      "Leadership wanted to adopt AI for predictive maintenance but lacked data infrastructure, skills, and a clear starting point.",
    approach:
      "Assessed data maturity, identified high-ROI use cases, built a proof-of-concept predictive model, and created a 18-month AI adoption roadmap.",
    outcome:
      "Deployed first production ML model predicting equipment failures 48 hours in advance, preventing $500K in downtime costs.",
    metrics: [
      { label: "Prediction Window", value: "48 hours" },
      { label: "Downtime Prevented", value: "$500K" },
      { label: "Model Accuracy", value: "91%" },
    ],
    relatedServices: ["data-analytics", "technical-leadership"],
  },
];
