/* ── 사이트 공통 타입 ── */
import type { InquiryType } from "@/lib/i18n";

export interface ContactForm {
  inquiryType: InquiryType | "";
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  consent: boolean;
}
