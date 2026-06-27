export type Publication = {
  id: string;
  title: string;
  excerpt: string;
  type: "article" | "whitepaper" | "talk" | "podcast" | "book";
  venue: string;
  date: string;
  tags: string[];
  link: string;
  featured: boolean;
};

export const publications: Publication[] = [
  {
    id: "cloud-native-patterns",
    title: "Cloud-Native Architecture Patterns for Enterprise Scale",
    excerpt:
      "Exploring proven patterns for building resilient, scalable systems in the cloud — from circuit breakers to event sourcing.",
    type: "article",
    venue: "InfoQ",
    date: "2024-03",
    tags: ["cloud-native", "architecture", "patterns"],
    link: "#",
    featured: true,
  },
  {
    id: "platform-engineering-whitepaper",
    title: "The Platform Engineering Playbook",
    excerpt:
      "A comprehensive whitepaper on building internal developer platforms that accelerate delivery while maintaining governance.",
    type: "whitepaper",
    venue: "Personal Blog",
    date: "2024-01",
    tags: ["platform-engineering", "DevOps", "IDP"],
    link: "#",
    featured: true,
  },
  {
    id: "kubecon-talk",
    title: "Scaling Kubernetes Operations: Lessons from 50 Clusters",
    excerpt:
      "Conference talk sharing operational learnings from managing Kubernetes at scale across multiple organizations.",
    type: "talk",
    venue: "KubeCon NA 2023",
    date: "2023-11",
    tags: ["kubernetes", "operations", "scaling"],
    link: "#",
    featured: true,
  },
  {
    id: "zero-trust-guide",
    title: "Implementing Zero Trust: A Practical Guide",
    excerpt:
      "Step-by-step guide to transitioning from perimeter-based security to identity-centric zero trust architecture.",
    type: "article",
    venue: "The New Stack",
    date: "2023-08",
    tags: ["security", "zero-trust", "IAM"],
    link: "#",
    featured: false,
  },
  {
    id: "data-mesh-podcast",
    title: "Data Mesh: Hype or Reality?",
    excerpt:
      "Podcast discussion on data mesh principles, when it makes sense, and practical implementation strategies.",
    type: "podcast",
    venue: "Data Engineering Podcast",
    date: "2023-06",
    tags: ["data-mesh", "data-engineering", "architecture"],
    link: "#",
    featured: false,
  },
  {
    id: "migration-strategies",
    title: "Choosing the Right Cloud Migration Strategy",
    excerpt:
      "Comparing rehost, replatform, refactor, and rebuild approaches with decision frameworks and real-world case studies.",
    type: "whitepaper",
    venue: "AWS Community",
    date: "2023-03",
    tags: ["cloud-migration", "strategy", "AWS"],
    link: "#",
    featured: false,
  },
  {
    id: "sre-book-review",
    title: "Building Reliable Systems: Beyond the SRE Book",
    excerpt:
      "Book chapter contribution on extending Site Reliability Engineering practices to non-tech organizations.",
    type: "book",
    venue: "O'Reilly — Modern SRE Practices",
    date: "2022-09",
    tags: ["SRE", "reliability", "operations"],
    link: "#",
    featured: false,
  },
  {
    id: "devops-days-talk",
    title: "From DevOps to Platform Engineering: Evolution or Revolution?",
    excerpt:
      "Exploring the shift from DevOps practices to platform engineering teams and what it means for organizations.",
    type: "talk",
    venue: "DevOpsDays 2022",
    date: "2022-05",
    tags: ["DevOps", "platform-engineering", "culture"],
    link: "#",
    featured: false,
  },
];
