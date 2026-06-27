import type { Metadata } from "next";
import ProjectsPageClient from "./ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects",
  description: "Portfolio of IT consulting projects across cloud, DevOps, security, and data platforms.",
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
