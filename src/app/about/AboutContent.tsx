"use client";

import { useLang } from "@/contexts/LanguageContext";
import { CONTACT_INFO, BUSINESS_REG_NO } from "@/lib/constants";
import { ContactBand, PageHead, Section, SectionHead } from "@/components/site/ui";
import { BrandList } from "@/components/site/products";

export default function AboutContent() {
  const { lang, t } = useLang();
  const a = t.about;
  const rows: [string, string][] = [
    [a.info.company, lang === "ko" ? "주식회사 일리아 (YLIA Co., Ltd.)" : "YLIA Co., Ltd. (주식회사 일리아)"],
    [a.info.ceo, lang === "ko" ? "최종훈" : "Choi Jonghoon"],
    [a.info.reg, BUSINESS_REG_NO],
    [a.info.address, t.contact.addressValue],
    [a.info.email, CONTACT_INFO.email],
    [a.info.phone, CONTACT_INFO.phone],
    [a.info.hours, a.hoursValue],
  ];
  return (
    <>
      <PageHead crumb={t.nav.about} title={a.title} sub={a.sub} />

      <Section className="!pt-4">
        <div className="grid gap-4 md:grid-cols-[260px_1fr] md:gap-8 border-t-2 border-primary pt-6">
          <h2 className="text-h3 font-display font-extrabold">{a.nameTitle}</h2>
          <p className="text-lg text-fg-secondary max-w-[760px]">{a.nameBody}</p>
        </div>
      </Section>

      <Section tone="surface">
        <SectionHead title={a.waysTitle} />
        <ul className="border-b border-line">
          {a.ways.map((w) => (
            <li key={w.t} className="border-t border-line py-6 grid gap-2 md:grid-cols-[420px_1fr] md:gap-8 md:items-center">
              <h3 className="text-h4 font-display font-extrabold">{w.t}</h3>
              <p className="text-md text-fg-muted">{w.d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHead title={a.infoTitle} />
        <dl className="border-b border-line">
          {rows.map(([k, v]) => (
            <div key={k} className="border-t border-line py-4 grid gap-1 md:grid-cols-[200px_1fr] md:gap-8">
              <dt className="text-sm font-semibold text-fg-muted">{k}</dt>
              <dd className="text-md">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="surface">
        <SectionHead title={t.brands.title} sub={t.brands.sub} />
        <BrandList />
      </Section>

      <ContactBand title={a.bandTitle} sub={a.bandSub} cta={t.band.cta} place="about_band" />
    </>
  );
}
