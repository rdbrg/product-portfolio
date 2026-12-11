import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/lib/language";
import { withBasePath } from "@/lib/paths";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { language } = useLanguage();
  const { shortTitle, year, tags } = { ...project, ...project.i18n?.[language] };
  const label = project.category === "other" ? (language === "ru" ? "Свой продукт" : "Own product") : tags[0];

  return (
    <Link href={`/projects/${project.slug}`} className="work-item">
      <div className="work-cover"><span className="cover-index" aria-hidden="true">0{index + 1}</span><div className="cover-window"><Image src={withBasePath(project.previewImage)} alt="" fill sizes="(min-width: 1100px) 25vw, (min-width: 600px) 50vw, 100vw" /></div></div>
      <div className="work-meta micro"><span>{label}</span><span>{year.replace(/-/g, '–')}</span></div>
      <h3>{shortTitle}<span aria-hidden="true">↗</span></h3>
      <p>{project.cardSummary[language]}</p>
    </Link>
  );
}
