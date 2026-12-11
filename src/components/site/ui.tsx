"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import { useLang } from "@/contexts/LanguageContext";
import type { Status } from "@/lib/site";

type BtnProps = { href: string; variant?: "primary" | "secondary"; size?: "md" | "sm"; className?: string; children: React.ReactNode; external?: boolean; onClick?: () => void };

export function ButtonLink({ href, variant = "primary", size = "md", className, children, external, onClick }: BtnProps) {
  const cls = cn(
    "inline-flex items-center justify-center gap-2 rounded-control font-semibold whitespace-nowrap transition-colors duration-[var(--ds-dur-base)]",
    size === "md" ? "h-control-lg px-6 text-md" : "h-control-sm px-4 text-sm",
    variant === "primary"
      ? "bg-primary text-on-primary hover:bg-primary-hover"
      : "border border-primary text-primary bg-transparent hover:bg-primary-soft",
    className,
  );
  if (external) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>{children}</a>;
  return <Link href={href} className={cls} onClick={onClick}>{children}</Link>;
}

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("container-ds", className)}>{children}</div>;
}

export function Section({ className, children, tone = "bg", id }: { className?: string; children: React.ReactNode; tone?: "bg" | "surface" | "tint"; id?: string }) {
  return (
    <section id={id} className={cn("py-16 md:py-[var(--ds-section-y)]", tone === "surface" && "bg-surface", tone === "tint" && "bg-bg-subtle", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHead({ title, sub, className, action }: { title: string; sub?: string; className?: string; action?: React.ReactNode }) {
  return (
    <div className={cn("mb-8 md:mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-[760px]">
        <h2 className="text-h2 font-display font-extrabold">{title}</h2>
        {sub && <p className="mt-2 text-md text-fg-muted">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function PageHead({ crumb, title, sub, children }: { crumb?: string; title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <section className="pt-12 pb-10 md:pt-[72px] md:pb-14">
      <Container>
        {crumb && <p className="text-sm text-fg-muted mb-3">{crumb}</p>}
        <h1 className="text-h1 font-display font-extrabold whitespace-pre-line max-w-[1000px]">{title}</h1>
        {sub && <p className="mt-4 text-lg text-fg-muted max-w-[760px]">{sub}</p>}
        {children && <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">{children}</div>}
      </Container>
    </section>
  );
}

export function StatusBadge({ status }: { status: Status }) {
  const { t } = useLang();
  return (
    <span className={cn("inline-flex items-center h-6 px-2 rounded-[4px] text-xs font-semibold shrink-0", status === "soon" ? "bg-bg-subtle text-fg-muted" : "bg-accent text-on-accent")}>
      {t.common.status[status]}
    </span>
  );
}

export function ContactBand({ title, sub, cta, href = "/contact", place }: { title: string; sub?: string; cta: string; href?: string; place: string }) {
  return (
    <section className="bg-bg-subtle">
      <Container className="py-12 md:py-14 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-h3 font-display font-extrabold">{title}</h2>
          {sub && <p className="mt-2 text-md text-fg-muted">{sub}</p>}
        </div>
        <ButtonLink href={href} onClick={() => track("cta_click", { place, target: href })}>{cta}</ButtonLink>
      </Container>
    </section>
  );
}

export function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-10 px-4 shrink-0 whitespace-nowrap rounded-control text-sm font-medium border transition-colors",
        active ? "bg-fg text-bg border-fg" : "border-line text-fg hover:border-line-strong bg-surface",
      )}
    >
      {children}
    </button>
  );
}
