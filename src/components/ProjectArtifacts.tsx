"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { SectionHeader } from "@/components/SectionHeader";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/lib/language";
import { withBasePath } from "@/lib/paths";

export type CaseImage = { src: string; title: string; description?: string };

const PreviewContext = createContext<((image: CaseImage, opener: HTMLButtonElement) => void) | null>(null);

export function CaseImageViewer({ children }: { children: ReactNode }) {
  const { language } = useLanguage();
  const ru = language === "ru";
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [image, setImage] = useState<CaseImage | null>(null);

  useEffect(() => {
    if (image && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [image]);

  return (
    <PreviewContext.Provider value={(nextImage, button) => {
      opener.current = button;
      setImage(nextImage);
    }}>
      {children}
      <dialog className="pc-dialog" ref={dialog} aria-labelledby="pc-preview-title"
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        onClose={() => {
          setImage(null);
          opener.current?.focus({ preventScroll: true });
        }}>
        {image && (
          <div className="pc-dialog-inner">
            <div className="pc-dialog-head">
              <p id="pc-preview-title">{image.title}</p>
              <button type="button" className="pc-link" onClick={() => dialog.current?.close()}>{ru ? "Закрыть" : "Close"}</button>
            </div>
            <Image src={withBasePath(image.src)} alt={image.title} width={1800} height={1000} className="pc-dialog-image" />
            <div className="pc-dialog-foot">
              {image.description && <p>{image.description}</p>}
              <a className="pc-link" href={withBasePath(image.src)} target="_blank" rel="noreferrer">
                {ru ? "Открыть оригинал в новой вкладке" : "Open full-size image in a new tab"} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        )}
      </dialog>
    </PreviewContext.Provider>
  );
}

export function CaseFigure({ src, title, description }: CaseImage) {
  const { language } = useLanguage();
  const open = useContext(PreviewContext);
  const enlarge = language === "ru" ? "Увеличить" : "Enlarge";
  if (!open) throw new Error("CaseFigure requires CaseImageViewer");

  return (
    <figure className="pc-figure">
      <button type="button" className="pc-plate" aria-haspopup="dialog" aria-label={`${enlarge}: ${title}`}
        onClick={event => open({ src, title, description }, event.currentTarget)}>
        <Image src={withBasePath(src)} alt="" fill sizes="(min-width: 960px) 45vw, 100vw" />
        <span className="pc-enlarge" aria-hidden="true">{enlarge} +</span>
      </button>
      <figcaption>
        {description ? <><strong>{title}</strong><span>{description}</span></> : title}
      </figcaption>
    </figure>
  );
}

export function ProjectArtifacts({ project }: { project: Project }) {
  const { language } = useLanguage();
  if (!project.artifacts?.length) return null;

  return (
    <section className="pc-artifacts" id="case-evidence">
      <SectionHeader title={language === "ru" ? "Рабочие материалы" : "Working materials"} description={project.screensIntro} />
      <div className="pc-gallery">
        {project.artifacts.map(artifact => {
          const { title, subtitle } = { ...artifact, ...artifact.i18n?.[language] };
          return <CaseFigure key={artifact.image} src={artifact.image} title={title} description={subtitle} />;
        })}
      </div>
    </section>
  );
}
