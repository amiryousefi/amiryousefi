import type { Metadata } from "next";
import ProductsPageClient from "./ProductsPageClient";

export const metadata: Metadata = {
  title: "Products",
  description: "Digital products, assessment kits, architecture templates, and advisory packages.",
};

export default function ProductsPage() {
  return <ProductsPageClient />;
}
