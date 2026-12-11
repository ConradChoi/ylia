"use client";

import Image from "next/image";
import { track } from "@/lib/analytics";
import { useLang } from "@/contexts/LanguageContext";
import { LOG, PRODUCTS, outboundUrl, productBySlug } from "@/lib/site";
import { ButtonLink, ContactBand, Container, PageHead, Section, SectionHead, StatusBadge } from "@/components/site/ui";
import { LogList, ProductGrid } from "@/components/site/products";

export default function DetailContent({ slug }: { slug: string }) {
  const { lang, t } = useLang();
  const p = productBySlug(slug)!;
  const d = p.detail!;
  const log = LOG.filter((e) => e.product === slug);
  const more = PRODUCTS.filter((x) => x.group === p.group && x.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHead crumb={`${t.detail.crumb}  /  ${t.groups[p.group].name}`} title={p.name[lang]} sub={p.one[lang]}>
        <div className="flex items-center gap-3 sm:mr-4">
          <StatusBadge status={p.status} />
          {p.url && <span className="text-sm text-fg-muted">{p.url.replace("https://", "")}</span>}
        </div>
        {p.url && (
          <ButtonLink href={outboundUrl(p.url, "detail")} external onClick={() => track("outbound_click", { product: p.slug, place: "detail" })}>
            {t.detail.openSite}
          </ButtonLink>
        )}
        <ButtonLink href="/contact?type=dev" variant="secondary" onClick={() => track("cta_click", { place: "detail", target: p.slug })}>
          {t.detail.makeLike}
        </ButtonLink>
      </PageHead>

      {p.image && (
        <Container>
          <div className="card overflow-hidden">
            <div className="relative aspect-[16/10]">
              <Image src={p.image} alt={p.name[lang]} fill sizes="(max-width: 1200px) 100vw, 1200px" className="object-cover object-top" priority />
            </div>
          </div>
        </Container>
      )}

      <Section>
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="text-h4 font-bold">{t.detail.what}</h2>
            <p className="mt-3 text-md leading-[1.8]">{d.problem[lang]}</p>
            <h2 className="mt-8 text-h4 font-bold">{t.detail.who}</h2>
            <p className="mt-3 text-md">{p.who[lang]}</p>
            {d.app && (
              <>
                <h2 className="mt-8 text-h4 font-bold">{t.detail.app}</h2>
                <p className="mt-3 text-md">{d.app[lang]}</p>
              </>
            )}
          </div>
          <div>
            <h2 className="text-h4 font-bold">{t.detail.features}</h2>
            <ul className="mt-3 border-b border-line">
              {d.features[lang].map((f) => <li key={f} className="border-t border-line py-4 text-md">{f}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      {log.length > 0 && (
        <Section tone="surface">
          <SectionHead title={t.detail.log} />
          <LogList entries={log} hideProduct />
        </Section>
      )}

      {more.length > 0 && (
        <Section>
          <SectionHead title={t.detail.more} />
          <ProductGrid items={more} place="detail_more" />
        </Section>
      )}

      <ContactBand title={t.detail.ctaTitle} sub={t.detail.ctaSub} cta={t.detail.ctaBtn} href="/work-with-us" place="detail_band" />
    </>
  );
}
