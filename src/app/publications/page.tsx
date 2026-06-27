import type { Metadata } from "next";
import PublicationsPageClient from "./PublicationsPageClient";

export const metadata: Metadata = {
  title: "Publications",
  description: "Articles, whitepapers, conference talks, and podcasts on enterprise technology and IT consulting.",
};

export default function PublicationsPage() {
  return <PublicationsPageClient />;
}
