"use client";

import { useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import { useLang } from "@/contexts/LanguageContext";
import { CONTACT_INFO } from "@/lib/constants";
import { INQUIRY_TYPES, type InquiryType } from "@/lib/i18n";
import type { ContactForm } from "@/types";
import { ButtonLink, Container, PageHead } from "@/components/site/ui";

const INITIAL: ContactForm = { inquiryType: "", name: "", email: "", phone: "", company: "", message: "", consent: false };
const noopSubscribe = () => () => {};
const isType = (v: string | null): v is InquiryType => !!v && (INQUIRY_TYPES as string[]).includes(v);

const inputCls = "w-full h-input px-3.5 rounded-control border border-line bg-surface text-md placeholder:text-fg-muted/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

export default function ContactContent() {
  const { lang, t } = useLang();
  const c = t.contact;
  const [form, setForm] = useState<ContactForm>(INITIAL);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [typeError, setTypeError] = useState(false);

  /* 다른 페이지에서 ?type=ai 처럼 분야를 골라 오면 미리 선택 (직접 고르면 그것을 따름) */
  const preset = useSyncExternalStore(noopSubscribe, () => new URLSearchParams(window.location.search).get("type"), () => null);
  const inquiryType: InquiryType | "" = form.inquiryType || (isType(preset) ? preset : "");

  function onChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value, type } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!inquiryType) { setTypeError(true); document.getElementById("type-group")?.focus(); return; }
    if (!form.consent) return alert(c.consentAlert);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, inquiryType, language: lang }),
      });
      const data = await res.json();
      if (data.success) {
        track("generate_lead", { form: "contact", language: lang, inquiry_type: inquiryType });
        setStatus("success");
        setForm(INITIAL);
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const field = (name: "name" | "email" | "phone" | "company", required: boolean, type = "text") => (
    <div className="space-y-1.5">
      <label htmlFor={name} className="text-sm font-semibold">
        {c.fields[name].label} {required ? <span className="text-danger">*</span> : <span className="font-normal text-fg-muted">({c.optional})</span>}
      </label>
      <input id={name} name={name} type={type} required={required} value={form[name]} onChange={onChange}
        placeholder={c.fields[name].placeholder} autoComplete={{ name: "name", email: "email", phone: "tel", company: "organization" }[name]} className={inputCls} />
    </div>
  );

  return (
    <>
      <PageHead crumb={t.nav.contact} title={c.title} sub={c.sub} />
      <Container className="pb-20 md:pb-24 grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-16 lg:items-start">
        <div>
          {status === "success" ? (
            <div className="card p-8 md:p-10" role="status">
              <h2 className="text-h3 font-display font-extrabold">{c.successTitle}</h2>
              <p className="mt-2 text-md text-fg-muted">{c.successSub}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/products">{c.successCta}</ButtonLink>
                <button type="button" onClick={() => setStatus("idle")} className="h-control-lg px-6 rounded-control border border-line font-semibold">{c.newInquiry}</button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-6" noValidate={false}>
              <fieldset>
                <legend className="text-sm font-semibold mb-2">{c.typeLabel} <span className="text-danger">*</span></legend>
                <div id="type-group" tabIndex={-1} role="radiogroup" aria-invalid={typeError} className="flex flex-wrap gap-2">
                  {INQUIRY_TYPES.map((k) => (
                    <label key={k} className={cn(
                      "h-10 px-4 inline-flex items-center rounded-control border text-sm font-medium cursor-pointer transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary",
                      inquiryType === k ? "bg-fg text-bg border-fg" : "bg-surface border-line hover:border-line-strong",
                    )}>
                      <input type="radio" name="inquiryType" value={k} checked={inquiryType === k} className="sr-only"
                        onChange={() => { setForm((f) => ({ ...f, inquiryType: k })); setTypeError(false); }} />
                      {c.types[k]}
                    </label>
                  ))}
                </div>
                {typeError && <p className="mt-2 text-sm text-danger">{c.typeRequired}</p>}
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                {field("name", true)}
                {field("company", false)}
                {field("email", true, "email")}
                {field("phone", false, "tel")}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-sm font-semibold">{c.fields.message.label} <span className="text-danger">*</span></label>
                <textarea id="message" name="message" required rows={6} value={form.message} onChange={onChange}
                  placeholder={c.fields.message.placeholder} className={cn(inputCls, "h-auto py-3 resize-y")} />
              </div>

              <div className="rounded-card bg-bg-subtle p-4 space-y-3">
                <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-xs text-fg-secondary">
                  {c.consentNotice.map(({ label, value }) => (
                    <div key={label} className="contents"><dt className="font-semibold">{label}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
                <label className="flex items-start gap-3 cursor-pointer text-sm">
                  <input type="checkbox" name="consent" checked={form.consent} onChange={onChange} className="mt-0.5 h-5 w-5 accent-[var(--ds-brand)]" />
                  {c.consent}
                </label>
              </div>

              <button type="submit" disabled={status === "sending"}
                className="w-full sm:w-auto h-control-lg px-10 rounded-control bg-primary text-on-primary font-semibold hover:bg-primary-hover disabled:opacity-60 transition-colors">
                {status === "sending" ? c.sending : c.submit}
              </button>
              {status === "error" && <p role="alert" className="text-sm text-danger">{c.error}</p>}
            </form>
          )}
        </div>

        <aside className="card p-7 space-y-5">
          <h2 className="text-lg font-bold">{c.infoTitle}</h2>
          {[
            [c.infoLabels.email, CONTACT_INFO.email],
            [c.infoLabels.phone, CONTACT_INFO.phone],
            [c.infoLabels.address, c.addressValue],
            [c.infoLabels.hours, c.hoursValue],
          ].map(([k, v]) => (
            <div key={k}>
              <p className="text-sm font-semibold text-fg-muted">{k}</p>
              <p className="text-md">{v}</p>
            </div>
          ))}
          <p className="text-sm text-fg-muted border-t border-line pt-4">Global Buyers · {c.buyersNote}</p>
        </aside>
      </Container>
    </>
  );
}
