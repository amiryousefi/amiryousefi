import type { Metadata } from "next";
import UseCasesPageClient from "./UseCasesPageClient";

export const metadata: Metadata = {
  title: "Use Cases",
  description: "Real-world IT consulting use cases across cloud, security, data, and digital transformation.",
};

export default function UseCasesPage() {
  return <UseCasesPageClient />;
}
