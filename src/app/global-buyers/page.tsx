import type { Metadata } from "next";
import BuyersContent from "./BuyersContent";

export const metadata: Metadata = {
  title: "Global Buyers — Find trusted partners in Korea",
  description: "Find Korean manufacturers and service companies checked by our team, and talk to them in English on Find Korean Partners. Searching and quote requests are free.",
  alternates: { canonical: "/global-buyers" },
};

export default function BuyersPage() {
  return <BuyersContent />;
}
