import type { Metadata } from "next";
import ResourcesPageClient from "./ResourcesPageClient";

export const metadata: Metadata = {
  title: "Resources",
  description: "Free guides, templates, tools, and courses for cloud, DevOps, security, and data engineering.",
};

export default function ResourcesPage() {
  return <ResourcesPageClient />;
}
