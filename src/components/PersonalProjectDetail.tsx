"use client";

import Link from "next/link";
import type { PersonalCaseStudy } from "@/data/personalCaseStudies";
import type { PersonalProject } from "@/data/personalProjects";
import { useLanguage } from "@/lib/language";

const labels = {
  ru: { back: "Все личные проекты", kind: "Некоммерческий эксперимент", problem: "Проблема", role: "Задача и моя роль", decisions: "Ключевые решения", scenario: "Сценарий проверки", result: "Результат", limit: "Границы решения" },
  en: { back: "All personal projects", kind: "Non-commercial experiment", problem: "The problem", role: "My role and goal", decisions: "Key decisions", scenario: "Validation scenario", result: "Outcome", limit: "Limitations" },
};

export function PersonalProjectDetail({ project, study }: { project: PersonalProject; study: PersonalCaseStudy }) {
  const { language } = useLanguage();
  const story = study[language];
  const t = labels[language];
  const backLink = (
    <Link href="/#personal-ai-projects" className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-white/70 hover:text-white focus-visible:outline-purple">
      <span aria-hidden="true">←</span>{t.back}
    </Link>
  );

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 pb-16 pt-24 sm:px-10 sm:pt-32">
      {backLink}
      <article className="mt-8 sm:mt-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">{t.kind}</p>
        <h1 className="mt-3 text-balance text-3xl font-medium tracking-tight sm:text-4xl">{project[language].title}</h1>
        <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-white/75">{story.intro}</p>
        <div className="mb-5 mt-10 divide-y divide-white/15 border-y border-white/15">
          {(["problem", "role", "decisions", "scenario", "result", "limit"] as const).map((section) => (
            <section key={section} className="grid gap-2 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6 sm:py-7">
              <h2 className="text-lg font-semibold tracking-tight">{t[section]}</h2>
              {section === "decisions" ? (
                <ul className="space-y-5">
                  {story.decisions.map((decision) => (
                    <li key={decision.title}>
                      <h3 className="font-medium">{decision.title}</h3>
                      <p className="mt-1 leading-relaxed text-white/70">{decision.text}</p>
                    </li>
                  ))}
                </ul>
              ) : <p className="leading-relaxed text-white/70">{story[section]}</p>}
            </section>
          ))}
        </div>
      </article>
      {backLink}
    </main>
  );
}
