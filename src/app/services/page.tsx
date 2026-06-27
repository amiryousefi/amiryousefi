import type { Metadata } from "next";
import ServicesPageClient from "./ServicesPageClient";

export const metadata: Metadata = {
  title: "Services",
  description:
    "IT consulting services including cloud architecture, DevOps, security, data analytics, and fractional CTO leadership.",
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
