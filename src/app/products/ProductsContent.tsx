"use client";

import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { GROUPS, PRODUCTS, type GroupKey } from "@/lib/site";
import { Chip, Container, ContactBand, PageHead, Section, SectionHead } from "@/components/site/ui";
import { BrandList, ProductGrid } from "@/components/site/products";

export default function ProductsContent() {
  const { t } = useLang();
  const [filter, setFilter] = useState<GroupKey | "all">("all");
  const shown = filter === "all" ? GROUPS : [filter];

  return (
    <>
      <PageHead crumb={t.nav.products} title={t.products.title} sub={t.products.sub} />
      <Container className="pb-2">
        <div className="flex flex-wrap gap-2" role="group">
          <Chip active={filter === "all"} onClick={() => setFilter("all")}>{t.products.all} {PRODUCTS.length}</Chip>
          {GROUPS.map((g) => (
            <Chip key={g} active={filter === g} onClick={() => setFilter(g)}>
              {t.groups[g].name} {PRODUCTS.filter((p) => p.group === g).length}
            </Chip>
          ))}
        </div>
      </Container>
      {shown.map((g) => (
        <Section key={g} className="!py-12">
          <SectionHead title={t.groups[g].name} sub={t.groups[g].desc} />
          <ProductGrid items={PRODUCTS.filter((p) => p.group === g)} place="products" showImage />
        </Section>
      ))}
      <Section tone="surface">
        <SectionHead title={t.brands.title} sub={t.brands.sub} />
        <BrandList />
      </Section>
      <ContactBand title={t.products.ctaTitle} sub={t.products.ctaSub} cta={t.products.ctaBtn} href="/work-with-us" place="products_band" />
    </>
  );
}
