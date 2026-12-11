"use client";

import Image from "next/image";
import { track } from "@/lib/analytics";
import { useLang } from "@/contexts/LanguageContext";
import { outboundUrl, productBySlug } from "@/lib/site";
import { ButtonLink, ContactBand, Container, Section, SectionHead } from "@/components/site/ui";
import { ProductCard } from "@/components/site/products";

export default function BuyersContent() {
  const { t } = useLang();
  const b = t.buyers;
  const fkp = productBySlug("find-korean-partners")!;
  const seepn = productBySlug("seepn")!;
  return (
    <>
      <section className="pt-12 pb-14 md:pt-20 md:pb-20">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold text-primary">{b.eyebrow}</p>
            <h1 className="mt-3 text-display font-display font-extrabold whitespace-pre-line">{b.title}</h1>
            <p className="mt-5 text-lg text-fg-muted max-w-[560px]">{b.sub}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={outboundUrl(fkp.url!, "global_buyers")} external onClick={() => track("outbound_click", { product: fkp.slug, place: "global_buyers" })}>
                {b.openFkp}
              </ButtonLink>
              <ButtonLink href="/contact?type=sourcing" variant="secondary" onClick={() => track("cta_click", { place: "buyers_hero", target: "sourcing" })}>
                {b.talk}
              </ButtonLink>
            </div>
          </div>
          <div className="card overflow-hidden">
            <div className="relative aspect-[16/10]">
              <Image src={fkp.image!} alt="Find Korean Partners" fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover object-top" priority />
            </div>
          </div>
        </Container>
      </section>

      <Section tone="surface">
        <SectionHead title={b.howTitle} />
        <ol className="grid gap-4 md:grid-cols-3 md:gap-6">
          {b.how.map((s, i) => (
            <li key={s.t} className="card p-6">
              <p className="font-display text-h3 font-extrabold text-primary">{i + 1}</p>
              <h3 className="mt-2 text-lg font-bold">{s.t}</h3>
              <p className="mt-1 text-sm text-fg-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHead title={b.alsoTitle} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ProductCard p={seepn} place="global_buyers" />
        </div>
      </Section>

      <ContactBand title={b.bandTitle} sub={b.bandSub} cta={b.talk} href="/contact?type=sourcing" place="buyers_band" />
    </>
  );
}
