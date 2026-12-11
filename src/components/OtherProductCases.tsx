"use client";

import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "@/components/SectionHeader";
import { projects } from "@/data/projects";
import { useLanguage } from "@/lib/language";
import { withBasePath } from "@/lib/paths";

export function OtherProductCases({ currentSlug }: { currentSlug: string }) {
  const { language } = useLanguage();
  const ru = language === "ru";
  return (
    <section className="pc-related">
      <SectionHeader title={ru ? "Другие кейсы" : "Other cases"} />
      <ul className="pc-related-list">
        {projects.filter(project => project.slug !== currentSlug).map(project => {
          const local = { ...project, ...project.i18n?.[language] };
          return <li key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="pc-related-row">
              <span className="pc-related-thumb"><Image src={withBasePath(project.previewImage)} alt="" fill sizes="128px" /></span>
              <div>
                <span className="pc-kicker">{local.year}</span>
                <h3>{local.shortTitle}</h3>
                <p>{project.cardSummary[language]}</p>
              </div>
              <span aria-hidden="true" className="pc-related-arrow">→</span>
            </Link>
          </li>;
        })}
      </ul>
      <div className="pc-related-foot">
        <Link className="pc-link" href="/#product-cases">{ru ? "Все кейсы" : "All cases"}</Link>
        <Link className="pc-link" href="/#contact">{ru ? "Связаться с Вадимом" : "Contact Vadim"}</Link>
      </div>
    </section>
  );
}
