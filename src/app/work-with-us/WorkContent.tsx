"use client";

import Link from "next/link";
import { track } from "@/lib/analytics";
import { useLang } from "@/contexts/LanguageContext";
import { ButtonLink, ContactBand, PageHead, Section, SectionHead } from "@/components/site/ui";

const AREAS = ["dev", "ai", "edu", "partner"] as const;

export default function WorkContent() {
  const { t } = useLang();
  const w = t.work;
  return (
    <>
      <PageHead crumb={t.nav.work} title={w.title} sub={w.sub}>
        <ButtonLink href="/contact?type=dev" onClick={() => track("cta_click", { place: "work_head", target: "contact" })}>{w.cta}</ButtonLink>
      </PageHead>

      <Section className="!pt-4">
        <SectionHead title={w.areasTitle} />
        <ul className="border-b border-line">
          {AREAS.map((a) => (
            <li key={a} className="border-t border-line py-7 grid gap-2 md:grid-cols-[260px_1fr_1fr_auto] md:gap-8 md:items-center">
              <h3 className="text-h4 font-display font-extrabold">{w.areas[a].name}</h3>
              <p className="text-md">{w.areas[a].desc}</p>
              <p className="text-sm text-link">{w.areas[a].proof}</p>
              <Link
                href={`/contact?type=${a}`}
                onClick={() => track("cta_click", { place: "work_area", target: a })}
                className="text-sm font-semibold text-link underline underline-offset-4"
              >
                {w.ask}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface">
        <SectionHead title={w.stepsTitle} />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {w.steps.map((s, i) => (
            <li key={s.t} className="card p-6">
              <p className="font-display text-h3 font-extrabold text-primary">{i + 1}</p>
              <h3 className="mt-2 text-lg font-bold">{s.t}</h3>
              <p className="mt-1 text-sm text-fg-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHead title={w.faqTitle} />
        <div className="border-b border-line">
          {w.faq.map((f) => (
            <details key={f.q} className="group border-t border-line py-5">
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-lg font-bold">
                {f.q}
                <span aria-hidden className="text-fg-muted transition-transform group-open:rotate-45 text-2xl leading-none">+</span>
              </summary>
              <p className="mt-3 text-md text-fg-muted max-w-[820px]">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <ContactBand title={w.bandTitle} sub={w.bandSub} cta={w.cta} href="/contact?type=dev" place="work_band" />
    </>
  );
}
