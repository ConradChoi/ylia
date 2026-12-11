"use client";

import Link from "next/link";
import Image from "next/image";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import { useLang } from "@/contexts/LanguageContext";
import { BRANDS, LOG, outboundUrl, productBySlug, type Product } from "@/lib/site";
import { StatusBadge } from "./ui";

/* 제품 카드: 상세 페이지가 있으면 상세로, 없으면 제품 사이트로 바로 나간다 */
export function ProductCard({ p, place, showImage = false }: { p: Product; place: string; showImage?: boolean }) {
  const { lang, t } = useLang();
  const href = p.detail ? `/products/${p.slug}` : p.url ? outboundUrl(p.url, place) : undefined;
  const external = !p.detail && !!p.url;
  const body = (
    <>
      {showImage && p.image && (
        <div className="relative aspect-[16/10] border-b border-line bg-bg-subtle overflow-hidden rounded-t-card">
          <Image src={p.image} alt="" fill sizes="(max-width: 768px) 100vw, 384px" className="object-cover object-top" />
        </div>
      )}
      <div className="p-6 flex flex-col gap-2 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-h4 font-display font-extrabold">{p.name[lang]}</h3>
          <StatusBadge status={p.status} />
        </div>
        <p className="text-md">{p.one[lang]}</p>
        <p className="text-sm text-fg-muted">{p.who[lang]}</p>
        <p className={cn("mt-auto pt-3 text-sm font-semibold", href ? "text-link" : "text-fg-muted")}>
          {href ? t.common.open : t.common.soon}
        </p>
      </div>
    </>
  );
  const cls = "card flex flex-col h-full transition-colors hover:border-line-strong";
  if (!href) return <div className={cls}>{body}</div>;
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} onClick={() => track("outbound_click", { product: p.slug, place })}>
        {body}
      </a>
    );
  return <Link href={href} className={cls}>{body}</Link>;
}

export function ProductGrid({ items, place, showImage }: { items: Product[]; place: string; showImage?: boolean }) {
  return (
    <div className="grid gap-5 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => <ProductCard key={p.slug} p={p} place={place} showImage={showImage} />)}
    </div>
  );
}

/* 오늘 날짜(브라우저 기준). 서버 렌더에서는 null → '예정' 표시를 하지 않는다 */
const noopSubscribe = () => () => {};
function useToday() {
  return useSyncExternalStore(noopSubscribe, () => new Date().toISOString().slice(0, 10), () => null);
}

/* 출시 기록 목록 */
export function LogList({ entries = LOG, limit, hideProduct = false }: { entries?: typeof LOG; limit?: number; hideProduct?: boolean }) {
  const { lang, t } = useLang();
  const today = useToday();
  const list = limit ? entries.slice(0, limit) : entries;
  if (!list.length) return <p className="text-fg-muted">{t.log.empty}</p>;
  return (
    <ol className="border-b border-line">
      {list.map((e, i) => {
        const p = productBySlug(e.product);
        const planned = today !== null && e.date > today;
        return (
          <li key={i} className={cn("border-t border-line py-5 grid gap-1 md:gap-8 md:items-center", hideProduct ? "md:grid-cols-[140px_1fr]" : "md:grid-cols-[140px_220px_1fr]")}>
            <span className="text-sm font-semibold text-fg-muted tabular-nums">{e.date.replaceAll("-", ". ")}.</span>
            {!hideProduct && <span className="text-sm font-bold text-link">{p?.name[lang] ?? e.product}</span>}
            <span className="text-md">
              {e.text[lang]}
              {planned && <span className="ml-2 inline-flex h-6 items-center px-2 rounded-[4px] bg-bg-subtle text-xs font-semibold text-fg-muted">{t.common.planned}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function BrandList() {
  const { lang } = useLang();
  return (
    <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
      {BRANDS.map((b) => (
        <li key={b.url}>
          <a
            href={outboundUrl(b.url, "brands")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("outbound_click", { product: b.url, place: "brands" })}
            className="card block h-full p-6 hover:border-line-strong transition-colors"
          >
            <p className="text-lg font-bold">{b.name[lang]}</p>
            <p className="mt-1 text-sm text-fg-muted">{b.one[lang]}</p>
            <p className="mt-3 text-sm font-semibold text-link">{b.url.replace("https://", "")}</p>
          </a>
        </li>
      ))}
    </ul>
  );
}
