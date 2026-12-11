import type { Metadata } from "next";
import WorkContent from "./WorkContent";

export const metadata: Metadata = {
  title: "Work with us",
  description: "Web and app development, AI adoption, training, and partnerships — built the way YLIA builds its own products.",
  alternates: { canonical: "/work-with-us" },
};

export default function WorkPage() {
  return <WorkContent />;
}
