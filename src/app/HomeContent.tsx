"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { track } from "@/lib/analytics";
import { useLang } from "@/contexts/LanguageContext";
import { GROUPS, PRODUCTS, type GroupKey } from "@/lib/site";
import type { InquiryType } from "@/lib/i18n";
import { ButtonLink, Chip, Container, ContactBand, Section, SectionHead } from "@/components/site/ui";
import { BrandList, LogList, ProductGrid } from "@/components/site/products";

const SHOWCASE = ["shapetest", "church", "find-korean-partners", "bookmaker"];
const AREAS: ("dev" | "ai" | "edu" | "partner")[] = ["dev", "ai", "edu", "partner"];

export default function HomeContent() {
  const { lang, t } = useLang();
  const [group, setGroup] = useState<GroupKey>("mind");

  return (
    <>
      {/* 첫 화면 */}
      <section className="pt-12 pb-14 md:pt-20 md:pb-20">
        <Container className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <h1 className="text-[clamp(32px,1.2rem+2.2vw,50px)] leading-[1.25] font-display font-extrabold whitespace-pre-line text-balance">{t.home.title}</h1>
            <p className="mt-5 text-lg text-fg-muted max-w-[560px]">{t.home.sub}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/products">{t.home.ctaProducts}</ButtonLink>
              <ButtonLink href="/work-with-us" variant="secondary" onClick={() => track("cta_click", { place: "home_hero", target: "/work-with-us" })}>
                {t.home.ctaWork}
              </ButtonLink>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 md:gap-4" aria-hidden="true">
            {SHOWCASE.map((slug, i) => {
              const p = PRODUCTS.find((x) => x.slug === slug)!;
              return (
                <div key={slug} className={i % 2 === 1 ? "translate-y-6" : ""}>
                  <div className="card overflow-hidden">
                    <div className="relative aspect-[16/10] bg-bg-subtle">
                      <Image src={p.image!} alt="" fill sizes="(max-width: 1024px) 50vw, 300px" className="object-cover object-top" priority={i < 2} />
                    </div>
                    <p className="px-3 py-2 text-xs font-semibold border-t border-line truncate">{p.name[lang]}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 해외 바이어 띠: 영어·일본어·중국어 화면에서만 */}
      {lang !== "ko" && (
        <div className="bg-primary text-on-primary">
          <Container className="py-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold">{t.home.buyerBand}</p>
            <Link href="/global-buyers" className="font-semibold underline underline-offset-4">{t.home.buyerCta}</Link>
          </Container>
        </div>
      )}

      {/* 제품 목록 */}
      <Section tone="surface" id="products">
        <SectionHead
          title={t.home.productsTitle}
          sub={t.home.productsSub}
          action={<Link href="/products" className="text-sm font-semibold text-link">{t.common.viewAll} ({PRODUCTS.length})</Link>}
        />
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 -mx-[var(--ds-gutter)] px-[var(--ds-gutter)] md:mx-0 md:px-0" role="group">
          {GROUPS.map((g) => (
            <Chip key={g} active={group === g} onClick={() => setGroup(g)}>
              {t.groups[g].name} {PRODUCTS.filter((p) => p.group === g).length}
            </Chip>
          ))}
        </div>
        <p className="mb-5 text-sm text-fg-muted">{t.groups[group].desc}</p>
        <ProductGrid items={PRODUCTS.filter((p) => p.group === group)} place="home" />
      </Section>

      {/* 만드는 방식 */}
      <Section>
        <SectionHead title={t.home.makeTitle} sub={t.home.makeSub} />
        <ol className="grid gap-5 md:grid-cols-3 md:gap-6">
          {t.home.make.map((s, i) => (
            <li key={s.t} className="border-t-2 border-primary pt-5">
              <p className="font-display text-h3 font-extrabold text-primary">{i + 1}</p>
              <h3 className="mt-2 text-h4 font-bold">{s.t}</h3>
              <p className="mt-2 text-md text-fg-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 최근 출시 기록 */}
      <Section tone="surface">
        <SectionHead title={t.home.logTitle} action={<Link href="/log" className="text-sm font-semibold text-link">{t.home.logAll}</Link>} />
        <LogList limit={5} />
      </Section>

      {/* 함께 만들기 */}
      <Section>
        <SectionHead title={t.home.workTitle} sub={t.home.workSub} />
        <ul className="border-b border-line">
          {AREAS.map((a) => {
            const area = t.work.areas[a];
            return (
              <li key={a} className="border-t border-line py-6 grid gap-2 md:grid-cols-[260px_1fr_auto] md:gap-8 md:items-center">
                <h3 className="text-h4 font-display font-extrabold">{area.name}</h3>
                <div>
                  <p className="text-md">{area.desc}</p>
                  <p className="mt-1 text-sm text-link">{area.proof}</p>
                </div>
                <Link
                  href={`/contact?type=${a as InquiryType}`}
                  onClick={() => track("cta_click", { place: "home_work", target: a })}
                  className="text-sm font-semibold text-link underline underline-offset-4 md:no-underline md:hover:underline"
                >
                  {t.home.workAsk}
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* 함께하는 브랜드 */}
      <Section tone="surface">
        <SectionHead title={t.brands.title} sub={t.brands.sub} />
        <BrandList />
      </Section>

      <ContactBand title={t.band.title} sub={t.band.sub} cta={t.band.cta} place="home_band" />
    </>
  );
}
