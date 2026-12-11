"use client";

import Link from "next/link";
import type { PersonalCaseStudy } from "@/data/personalCaseStudies";
import type { PersonalProject } from "@/data/personalProjects";
import { useLanguage } from "@/lib/language";

const labels = {
  ru: { back: "Все личные проекты", kind: "Некоммерческий эксперимент", contents: "В этом эксперименте", problem: "Проблема", role: "Задача и моя роль", decisions: "Ключевые решения", scenario: "Сценарий проверки", result: "Результат", limit: "Границы решения" },
  en: { back: "All personal projects", kind: "Non-commercial experiment", contents: "In this experiment", problem: "The problem", role: "My role and goal", decisions: "Key decisions", scenario: "Validation scenario", result: "Outcome", limit: "Limitations" },
};

const textLink = "inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[color:var(--accent)] underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--accent)]";
const heading = "text-xl font-semibold leading-tight tracking-tight sm:text-2xl";
const prose = "max-w-[64ch] text-base leading-7 text-[color:var(--muted)]";

export function PersonalProjectDetail({ project, study }: { project: PersonalProject; study: PersonalCaseStudy }) {
  const { language } = useLanguage();
  const story = study[language];
  const t = labels[language];
  const backLink = (
    <Link href="/#personal-ai-projects" className={textLink}>
      <span aria-hidden="true">←</span> {t.back}
    </Link>
  );

  return (
    <main className="bg-white text-[color:var(--ink)]">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-3 sm:px-10 sm:pb-16 sm:pt-5">
        {backLink}
        <article>
          <header className="border-b border-[color:var(--ink)] pb-8 pt-8 sm:pb-12 sm:pt-14">
            <p className="mb-4 border-l-2 border-[color:var(--accent)] pl-3 text-xs font-bold uppercase tracking-[0.1em] text-[color:var(--muted)]">{t.kind}</p>
            <div className="grid items-start gap-5 lg:grid-cols-2 lg:gap-14">
              <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-6xl">{project[language].title}</h1>
              <div>
                <p className="max-w-[54ch] text-lg leading-relaxed sm:text-xl sm:leading-relaxed">{story.intro}</p>
                <nav aria-label={t.contents} className="mt-3 flex flex-wrap gap-x-6">
                  {(["decisions", "scenario"] as const).map((section) => (
                    <a key={section} href={`#${section}`} className={textLink}>{t[section]} <span aria-hidden="true">↓</span></a>
                  ))}
                </nav>
              </div>
            </div>
          </header>

          <div className="grid gap-7 border-b border-[color:var(--line)] py-8 sm:py-12 md:grid-cols-2 lg:gap-14">
            {(["problem", "role"] as const).map((section) => (
              <section key={section}>
                <h2 className={heading}>{t[section]}</h2>
                <p className={`mt-3 ${prose}`}>{story[section]}</p>
              </section>
            ))}
          </div>

          <section id="decisions" className="grid scroll-mt-20 items-baseline gap-6 py-8 sm:py-12 lg:grid-cols-[1fr_2fr] lg:gap-14">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{t.decisions}</h2>
            <ol role="list" className="divide-y divide-[color:var(--line)]">
              {story.decisions.map((decision, index) => (
                <li key={decision.title} className="grid grid-cols-[2ch_minmax(0,1fr)] items-baseline gap-x-4 py-5 first:pt-0 last:pb-0 sm:gap-x-6 sm:py-6">
                  <span aria-hidden="true" className="text-sm font-semibold tabular-nums text-[color:var(--accent)]">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className={heading}>{decision.title}</h3>
                    <p className={`mt-2 ${prose}`}>{decision.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <div className="grid gap-7 border-t-2 border-[color:var(--ink)] bg-[var(--surface)] p-5 sm:p-8 md:grid-cols-2 lg:gap-12">
            {(["scenario", "result"] as const).map((section) => (
              <section key={section} id={section} className="scroll-mt-20">
                <h2 className={heading}>{t[section]}</h2>
                <p className="mt-3 max-w-[64ch] leading-7">{story[section]}</p>
              </section>
            ))}
          </div>
          <section className="mb-3 grid items-baseline gap-3 border-b border-[color:var(--line)] py-8 sm:mb-5 lg:grid-cols-[1fr_2fr] lg:gap-14">
            <h2 className={heading}>{t.limit}</h2>
            <p className={prose}>{story.limit}</p>
          </section>
        </article>
        {backLink}
      </div>
    </main>
  );
}
