import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/lib/language";
import { withBasePath } from "@/lib/paths";

export function ProjectCard({ project }: { project: Project }) {
  const { language } = useLanguage();
  const { shortTitle, year, tags } = { ...project, ...project.i18n?.[language] };

  return (
    <Link href={`/projects/${project.slug}`} className="group flex min-w-0 flex-col rounded-xl border border-white/15 bg-[#191919] transition-colors hover:border-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple">
      <div className="relative aspect-[16/9] overflow-hidden rounded-t-xl border-b border-white/15">
        <Image src={withBasePath(project.previewImage)} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-sm tabular-nums text-white/65">{year}</p>
        <h3 className="mt-2 flex items-baseline justify-between gap-3 text-2xl font-semibold tracking-tight">
          {shortTitle}<span aria-hidden="true" className="text-purple">→</span>
        </h3>
        <p className="mb-5 mt-2 leading-relaxed text-white/80">{project.cardSummary[language]}</p>
        <ul className="mt-auto flex flex-wrap gap-2">
          {tags.map((tag) => <li key={tag} className="rounded-full border border-white/20 px-2.5 py-1 text-xs text-white/70">{tag}</li>)}
        </ul>
      </div>
    </Link>
  );
}
