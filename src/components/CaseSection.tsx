"use client";

import { Fragment } from "react";
import { CaseFigure, type CaseImage } from "@/components/ProjectArtifacts";
import { SectionHeader } from "@/components/SectionHeader";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/lib/language";

type CaseSectionProps = {
  title: string;
  id?: string;
  paragraphs?: string[];
  items?: string[];
  note?: string;
  image?: CaseImage;
};

export function CaseSection({ title, id, paragraphs, items, note, image }: CaseSectionProps) {
  return (
    <section className="pc-section" id={id}>
      <SectionHeader title={title} />
      <div className="pc-prose">
        {paragraphs?.map(text => <p key={text}>{text}</p>)}
        {note && <p className="pc-note">{note}</p>}
        {items?.length ? (
          <ul className="pc-list">
            {items.map(item => <li key={item} className={item.endsWith(":") ? "pc-list-label" : undefined}>{item}</li>)}
          </ul>
        ) : null}
        {image && <CaseFigure {...image} />}
      </div>
    </section>
  );
}

type Study = Project["caseStudy"];

const sections = [
  ["context", "Контекст", "Context"],
  ["role", "Моя роль", "My role"],
  ["problemUser", "Проблема пользователей", "User problem"],
  ["problemBusiness", "Задача бизнеса", "Business problem"],
  ["research", "Исследования и инсайты", "Research and insights"],
  ["cjm", "CJM и улучшение UX", "CJM and UX improvements"],
  ["hypothesis", "Гипотеза", "Hypothesis"],
  ["solution", "Решение", "Solution"],
  ["validation", "Проверка", "Validation"],
  ["results", "Результаты", "Results"],
  ["insights", "Дополнительные инсайты", "Further insights"],
  ["conclusion", "Вывод", "Conclusion"],
] as const;

export function ProjectNarrative({ study, figures, cjmTitle, resultsTitle, resultsNote }: {
  study: Study;
  figures?: Partial<Record<keyof Study, CaseImage & { id?: string }>>;
  cjmTitle?: string;
  resultsTitle?: string;
  resultsNote?: string;
}) {
  const { language } = useLanguage();
  return sections.map(([key, ru, en]) => {
    const items = study[key];
    if (!items?.length) return null;
    const title = (key === "cjm" && cjmTitle) || (key === "results" && resultsTitle) || (language === "ru" ? ru : en);
    const prose = key === "context" || key === "conclusion";
    const figure = figures?.[key];
    return (
      <Fragment key={key}>
        <CaseSection title={title} id={key === "solution" ? "case-decision" : key === "results" ? "case-results" : undefined}
          paragraphs={prose ? items : undefined} items={prose ? undefined : items} note={key === "results" ? resultsNote : undefined} />
        {figure && <div className="pc-gallery pc-gallery-single" id={figure.id}><CaseFigure {...figure} /></div>}
      </Fragment>
    );
  });
}
