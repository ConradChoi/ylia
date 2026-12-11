import type { Metadata } from "next";
import LogContent from "./LogContent";

export const metadata: Metadata = {
  title: "Launch log",
  description: "What YLIA launched and when — new products and major updates in date order.",
  alternates: { canonical: "/log" },
};

export default function LogPage() {
  return <LogContent />;
}
