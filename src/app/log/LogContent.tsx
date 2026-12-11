"use client";

import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { LOG, type LogType } from "@/lib/site";
import { Chip, Container, PageHead, Section } from "@/components/site/ui";
import { LogList } from "@/components/site/products";

const TYPES: LogType[] = ["launch", "update", "app"];

export default function LogContent() {
  const { lang, t } = useLang();
  const [type, setType] = useState<LogType | "all">("all");
  const list = LOG.filter((e) => type === "all" || e.type === type).sort((a, b) => b.date.localeCompare(a.date));
  const months = [...new Set(list.map((e) => e.date.slice(0, 7)))];
  const monthLabel = (m: string) => {
    const [y, mo] = m.split("-").map(Number);
    return new Intl.DateTimeFormat({ ko: "ko-KR", en: "en-US", ja: "ja-JP", zh: "zh-CN" }[lang], { year: "numeric", month: "long" }).format(new Date(y, mo - 1, 1));
  };
  return (
    <>
      <PageHead crumb={t.nav.log} title={t.log.title} sub={t.log.sub} />
      <Container>
        <div className="flex flex-wrap gap-2" role="group">
          <Chip active={type === "all"} onClick={() => setType("all")}>{t.log.all}</Chip>
          {TYPES.map((k) => <Chip key={k} active={type === k} onClick={() => setType(k)}>{t.log.types[k]}</Chip>)}
        </div>
      </Container>
      <Section className="!pt-10">
        {months.length === 0 && <p className="text-fg-muted">{t.log.empty}</p>}
        <div className="space-y-12">
          {months.map((m) => (
            <div key={m}>
              <h2 className="text-h3 font-display font-extrabold mb-3">{monthLabel(m)}</h2>
              <LogList entries={list.filter((e) => e.date.startsWith(m))} />
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
