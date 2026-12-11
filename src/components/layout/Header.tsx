"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import { useLang } from "@/contexts/LanguageContext";
import { LANGUAGES, type Language } from "@/lib/i18n";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2 shrink-0" aria-label="YLIA">
      <Image src="/image/ylia.png" alt="" width={23} height={26} priority />
      <span className={cn("font-display text-[22px] font-extrabold tracking-tight", tone === "light" ? "text-fg-inverse" : "text-fg")}>YLIA</span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  /* 메뉴는 연 페이지에서만 열려 있고, 다른 페이지로 가면 자동으로 닫힌다 */
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const { lang, setLang, t } = useLang();

  const NAV = [
    { href: "/products", label: t.nav.products },
    { href: "/work-with-us", label: t.nav.work },
    { href: "/about", label: t.nav.about },
    { href: "/log", label: t.nav.log },
    { href: "/global-buyers", label: t.nav.buyers },
  ];
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-[var(--ds-z-sticky)] bg-bg/95 backdrop-blur border-b border-line">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-surface focus:px-3 focus:py-2 focus:rounded-control">
        {t.common.skip}
      </a>
      <div className="container-ds h-[var(--ds-header-h)] flex items-center justify-between gap-6">
        <Logo />
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={cn("text-[15px] font-medium hover:text-primary transition-colors", isActive(n.href) && "font-bold text-primary")}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <label className="hidden lg:block">
            <span className="sr-only">{t.nav.language}</span>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Language)}
              className="h-control-sm rounded-control border border-line bg-surface px-2 text-sm text-fg-muted cursor-pointer"
            >
              {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
          </label>
          <Link
            href="/contact"
            onClick={() => track("cta_click", { place: "header", target: "/contact" })}
            className="inline-flex h-control-sm items-center px-4 rounded-control bg-primary text-on-primary text-sm font-semibold hover:bg-primary-hover transition-colors"
          >
            {t.nav.contact}
          </Link>
          <button
            type="button"
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center -mr-2"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            {open ? <X size={24} strokeWidth={1.75} /> : <Menu size={24} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="lg:hidden border-t border-line bg-bg">
          <nav className="container-ds py-4 flex flex-col" aria-label="Mobile">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={isActive(n.href) ? "page" : undefined}
                className={cn("py-3 text-lg font-medium border-b border-line", isActive(n.href) && "text-primary font-bold")}
              >
                {n.label}
              </Link>
            ))}
            <p className="mt-5 mb-2 text-sm text-fg-muted">{t.nav.language}</p>
            <div className="grid grid-cols-4 gap-2">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setLang(l.code)}
                  aria-pressed={lang === l.code}
                  className={cn("h-11 rounded-control border text-sm", lang === l.code ? "border-primary text-primary font-semibold" : "border-line")}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
