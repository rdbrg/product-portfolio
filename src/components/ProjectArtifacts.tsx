"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/lib/language";
import { withBasePath } from "@/lib/paths";

export function ProjectArtifacts({ project }: { project: Project }) {
  const { language } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState<{ title: string; src: string } | null>(null);

  useEffect(() => {
    if (preview) dialog.current?.showModal();
  }, [preview]);

  if (!project.artifacts?.length) return null;

  return (
    <section className="pb-12">
      {project.screensIntro && <p className="mb-7 max-w-4xl text-lg leading-8 text-white/75">{project.screensIntro}</p>}
      <div className="grid gap-6 md:grid-cols-2">
        {project.artifacts.map((artifact) => {
          const { title, subtitle } = { ...artifact, ...artifact.i18n?.[language] };
          const src = withBasePath(artifact.image);

          return (
            <figure key={src}>
              <button type="button" aria-label={`${language === "ru" ? "Увеличить" : "Enlarge"}: ${title}`} onClick={() => setPreview({ title, src })} className="relative block aspect-[2/1] w-full cursor-zoom-in overflow-hidden rounded-lg border border-white/15 focus-visible:outline-purple">
                <Image src={src} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="origin-[35%_40%] scale-[1.35] object-cover" />
                <span className="absolute bottom-3 right-3 rounded bg-black/80 px-2.5 py-1 text-sm text-white">{language === "ru" ? "Увеличить" : "Enlarge"}</span>
              </button>
              <figcaption className="mt-4">
                <p className="text-xl font-semibold">{title}</p>
                <p className="mt-1 leading-relaxed text-white/70">{subtitle}</p>
              </figcaption>
            </figure>
          );
        })}
      </div>
      <dialog ref={dialog} aria-labelledby="artifact-title" onClose={() => setPreview(null)} onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }} className="max-h-[90dvh] w-[min(94vw,90rem)] max-w-none overflow-auto rounded-xl bg-[#191919] p-0 text-white backdrop:bg-black/85">
        {preview && <div className="p-4 sm:p-6">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <p id="artifact-title" className="font-semibold">{preview.title}</p>
            <button type="button" onClick={() => dialog.current?.close()} className="rounded px-3 py-2 text-sm underline focus-visible:outline-purple">{language === "ru" ? "Закрыть" : "Close"}</button>
          </div>
          <Image src={preview.src} alt={preview.title} width={1800} height={900} className="mx-auto h-auto max-h-[62dvh] w-auto max-w-full object-contain" />
          <a href={preview.src} target="_blank" rel="noreferrer" className="mt-4 inline-block rounded py-2 text-sm underline underline-offset-4 focus-visible:outline-purple">{language === "ru" ? "Открыть оригинал в новой вкладке" : "Open full-size image in a new tab"}</a>
        </div>}
      </dialog>
    </section>
  );
}
