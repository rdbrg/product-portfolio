import type { ReactNode } from "react";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/lib/language";

type EditorialCaseProps = {
  project: Pick<Project, "problem" | "role">;
  exampleTitle: string;
  example: ReactNode;
  chapters: { title: string; paragraphs: string[] }[];
  materialsTitle: string;
  children: ReactNode;
};

export function EditorialCase({ project, exampleTitle, example, chapters, materialsTitle, children }: EditorialCaseProps) {
  const { language } = useLanguage();

  return (
    <article className="mx-auto max-w-[1800px] px-6 pb-16 sm:px-10 lg:px-14">
      <div className="grid items-start gap-8 pb-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="max-w-2xl">
          <p className="text-[clamp(1.35rem,2.2vw,2.1rem)] leading-snug tracking-tight">{project.problem}</p>
          <p className="mb-2 mt-8 text-xs font-bold uppercase tracking-[0.15em] text-white/60">{language === "ru" ? "Моя роль" : "My role"}</p>
          <p className="max-w-lg text-lg leading-7 text-white/75">{project.role}</p>
        </div>
        <figure className="rounded-[1.75rem] bg-paper p-5 text-ink sm:p-8">
          <figcaption className="mb-5 border-b border-ink/20 pb-4">
            <strong className="text-lg tracking-tight">{exampleTitle}</strong>
          </figcaption>
          {example}
        </figure>
      </div>

      {chapters.map(({ title, paragraphs }, index) => (
        <section key={title} className="grid gap-5 border-t border-white/15 py-10 sm:py-14 lg:grid-cols-[0.4fr_0.6fr] lg:gap-12">
          <h2 className="max-w-md text-3xl font-semibold tracking-tight sm:text-4xl">
            <span aria-hidden="true" className="mb-3 block font-mono text-xs tracking-widest text-white/55">{String(index + 1).padStart(2, "0")}</span>
            {title}
          </h2>
          <div className="max-w-3xl space-y-4 text-lg leading-8 text-white/75">
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>
      ))}

      <details className="border-y border-white/15 py-6">
        <summary className="cursor-pointer text-xl font-semibold focus-visible:outline-purple">{materialsTitle}</summary>
        {children}
      </details>
    </article>
  );
}
