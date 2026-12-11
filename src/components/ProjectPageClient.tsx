"use client";

import Link from "next/link";
import { AromatnyMirCase } from "@/components/AromatnyMirCase";
import { BasisTelecomCase } from "@/components/BasisTelecomCase";
import { ProjectNarrative } from "@/components/CaseSection";
import { OtherProductCases } from "@/components/OtherProductCases";
import { CaseImageViewer, ProjectArtifacts } from "@/components/ProjectArtifacts";
import { SlabaemPlusCase } from "@/components/SlabaemPlusCase";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/lib/language";

const outcomes: Record<string, { ru: string; en: string }> = {
  "rossko-enterprise-services": {
    ru: "Единая модель ролей, статусов и ошибок для внутренних сервисов. Эффект оценён качественно.",
    en: "One model of roles, statuses and errors across internal services. The evidence is qualitative.",
  },
  "basis-telecom-marketplace": {
    ru: "Запущены маркетплейс, бэкофис и кабинет продавца. Рекламу оставили за рамками MVP.",
    en: "The marketplace, back office and seller workspace shipped. Advertising stayed outside the MVP.",
  },
  "aromatny-mir-ecommerce": {
    ru: "В 14-дневном A/B-тесте конверсия из карточки товара в корзину выросла на 12,4 процентного пункта.",
    en: "In a 14-day A/B test, product-page to add-to-cart conversion rose by 12.4 percentage points.",
  },
  "slabaem-musicians-platform": {
    ru: "49 оплат Plus за первые два месяца. Это ранний сигнал спроса, а не оценка долгосрочного удержания.",
    en: "49 Plus payments in the first two months. An early sign of demand, not a measure of long-term retention.",
  },
};

export function ProjectPageClient({ project }: { project: Project }) {
  const { language } = useLanguage();
  const ru = language === "ru";
  const local = { ...project, ...project.i18n?.[language] };
  let story;
  switch (project.slug) {
    case "slabaem-musicians-platform": story = <SlabaemPlusCase />; break;
    case "basis-telecom-marketplace": story = <BasisTelecomCase />; break;
    case "aromatny-mir-ecommerce": story = <AromatnyMirCase project={local} />; break;
    default:
      story = <>
        <ProjectArtifacts project={local} />
        <ProjectNarrative study={local.caseStudy} figures={project.slug === "rossko-enterprise-services" ? {
          cjm: { src: "/screens/cjm-regulated-task-flow.png", title: ru ? "CJM регламентированной операции" : "Regulated task CJM" },
        } : undefined} />
      </>;
  }

  return (
    <main className="pc-page">
      <div className="page-grid">
        <header className="pc-hero">
          <div className="pc-topline">
            <Link href="/#product-cases" className="pc-link"><span aria-hidden="true">← </span>{ru ? "Все кейсы" : "All cases"}</Link>
            <p className="pc-kicker">{local.company} / {local.year}</p>
          </div>
          <div className="pc-hero-grid">
            <div>
              <h1>{local.title}</h1>
              <p className="pc-deck">{project.cardSummary[language]}</p>
            </div>
            <dl className="pc-facts">
              <div><dt>{ru ? "Результат" : "Outcome"}</dt><dd>{outcomes[project.slug]?.[language] ?? local.result}</dd></div>
              <div><dt>{ru ? "Моя роль" : "My role"}</dt><dd>{local.role}</dd></div>
              <div><dt>{ru ? "Сфера" : "Industry"}</dt><dd>{local.industry}</dd><dd className="pc-tags">{local.tags.join(" · ")}</dd></div>
              {local.website && <div><dt>{ru ? "Сайт проекта" : "Project website"}</dt><dd>
                <a className="pc-link" href={local.website} target="_blank" rel="noreferrer">{new URL(local.website).hostname.replace(/^www\./, "")} <span aria-hidden="true">↗</span></a>
              </dd></div>}
            </dl>
          </div>
          <nav className="pc-jumps" aria-label={ru ? "Навигация по кейсу" : "Case navigation"}>
            <span className="pc-kicker">{ru ? "В кейсе" : "In this case"}</span>
            <a href="#case-decision" className="pc-link">{ru ? "Решение" : "Decision"}</a>
            <a href="#case-evidence" className="pc-link">{ru ? "Материалы" : "Evidence"}</a>
            <a href="#case-results" className="pc-link">{ru ? "Результаты" : "Results"}</a>
          </nav>
        </header>
        <CaseImageViewer key={project.slug}>{story}</CaseImageViewer>
        <OtherProductCases currentSlug={project.slug} />
      </div>
    </main>
  );
}
