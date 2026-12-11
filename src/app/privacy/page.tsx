import type { Metadata } from "next";
import PrivacyContent from "./PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy of YLIA Co., Ltd. (개인정보처리방침)",
  alternates: { canonical: "https://ylia.io/privacy" },
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
