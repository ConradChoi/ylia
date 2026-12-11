import type { Metadata } from "next";
import ProductsContent from "./ProductsContent";

export const metadata: Metadata = {
  title: "Products",
  description: "Products YLIA builds and runs: ShapeTest, MindSnap, Bible Guide, Church Finder, Dache, SEEPN, Find Korean Partners, Bookmaker and YLIA Studio.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return <ProductsContent />;
}
