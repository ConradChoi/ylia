"use client";

import Link from "next/link";
import { useLang } from "@/contexts/LanguageContext";
import { CONTACT_INFO, BUSINESS_REG_NO } from "@/lib/constants";
import { GROUPS, PRODUCTS, outboundUrl } from "@/lib/site";
import { Logo } from "./Header";

export default function Footer() {
  const { lang, t } = useLang();
  const company = [
    { href: "/about", label: t.nav.about },
    { href: "/work-with-us", label: t.nav.work },
    { href: "/log", label: t.nav.log },
    { href: "/global-buyers", label: t.nav.buyers },
    { href: "/contact", label: t.nav.contact },
  ];
  const linkCls = "text-sm text-fg-inverse/90 hover:text-white transition-colors";

  return (
    <footer className="bg-surface-inverse text-fg-inverse">
      <div className="container-ds py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_repeat(4,1fr)]">
          <div>
            <Logo tone="light" />
            <p className="mt-2 text-sm">{t.footer.tagline}</p>
          </div>
          {GROUPS.map((g) => (
            <div key={g}>
              <p className="text-sm font-bold mb-3">{t.groups[g].name}</p>
              <ul className="space-y-2">
                {PRODUCTS.filter((p) => p.group === g).map((p) => (
                  <li key={p.slug}>
                    {p.detail ? (
                      <Link href={`/products/${p.slug}`} className={linkCls}>{p.name[lang]}</Link>
                    ) : p.url ? (
                      <a href={outboundUrl(p.url, "footer")} target="_blank" rel="noopener noreferrer" className={linkCls}>{p.name[lang]}</a>
                    ) : (
                      <span className="text-sm text-fg-inverse/70">{p.name[lang]}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-sm font-bold mb-3">{t.footer.company}</p>
            <ul className="space-y-2">
              {company.map((c) => <li key={c.href}><Link href={c.href} className={linkCls}>{c.label}</Link></li>)}
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/15 text-[13px] leading-[1.8]">
          <p>{t.footer.biz.company} · {t.footer.biz.ceo}{lang === "ko" ? " 최종훈" : ""} · {t.footer.biz.reg} {BUSINESS_REG_NO}</p>
          <p>{t.footer.biz.address} · {CONTACT_INFO.email} · {CONTACT_INFO.phone}</p>
          <p className="mt-2">
            <Link href="/privacy" className="font-semibold underline underline-offset-2">{t.footer.privacy}</Link>
            <span className="ml-4">© 2026 YLIA Co., Ltd.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
