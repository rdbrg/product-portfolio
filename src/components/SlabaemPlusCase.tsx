"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { EditorialCase } from "@/components/EditorialCase";
import type { Project } from "@/data/projects";
import { draftForm, slabaemMaterials, slabaemStudy } from "@/data/slabaemPlusCase";
import { useLanguage } from "@/lib/language";
import { withBasePath } from "@/lib/paths";

export function SlabaemPlusCase({ project }: { project: Project }) {
  const { language } = useLanguage();
  const t = slabaemStudy[language];
  const dialog = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState(draftForm);

  function openScreen(screen: typeof draftForm) {
    setPreview(screen);
    dialog.current?.showModal();
  }

  return (
    <>
      <EditorialCase
        project={project}
        exampleTitle={t.example}
        example={
          <>
            <p className="text-sm font-medium text-ink/70">{t.fields}</p>
            <dl className="mt-5 space-y-5">
              <div className="rounded-xl bg-ink/[0.05] px-4 py-3">
                <dt className="text-xs font-semibold text-ink/70">{t.noteLabel}</dt>
                <dd className="mt-1 leading-relaxed">{t.note}</dd>
              </div>
              <div className="border-l-2 border-purple pl-4">
                <dt className="text-xs font-semibold text-ink/70">{t.draftLabel}</dt>
                <dd className="mt-2">
                  <strong className="block text-xl leading-tight tracking-tight">{t.title}</strong>
                  <p className="mt-2 leading-relaxed">{t.body}</p>
                </dd>
              </div>
            </dl>
            <div className="mt-5 border-t border-ink/20 pt-4">
              <button type="button" aria-haspopup="dialog" onClick={() => openScreen(draftForm)} className="text-sm font-semibold underline underline-offset-4 focus-visible:outline-purple">{t.open}</button>
            </div>
          </>
        }
        chapters={t.chapters}
        materialsTitle={t.materials}
      >
        {slabaemMaterials.map((group) => (
          <section key={group.en} className="mt-8">
            <h3 className="mb-4 text-xl font-semibold">{group[language]}</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.screens.map((screen) => (
                <button key={screen.file} type="button" aria-haspopup="dialog" onClick={() => openScreen(screen)} className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 text-left hover:border-white/50 focus-visible:outline-purple">
                  <Image src={withBasePath(`/screens/${screen.file}`)} alt="" width={800} height={450} className="aspect-video w-full bg-white object-contain" />
                  <span className="block px-4 py-3 text-sm font-semibold">{screen[language]}</span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </EditorialCase>
      <dialog ref={dialog} aria-label={preview[language]} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }} className="max-h-[92dvh] w-fit max-w-[94vw] rounded-2xl bg-ink p-0 text-paper backdrop:bg-black/85 backdrop:backdrop-blur-sm">
        <div className="p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <strong className="text-sm">{preview[language]}</strong>
            <button type="button" onClick={() => dialog.current?.close()} className="rounded-full border border-white/30 px-4 py-2 text-sm focus-visible:outline-purple">{t.close}</button>
          </div>
          <a href={withBasePath(`/screens/${preview.file}`)} target="_blank" rel="noreferrer" aria-label={language === "ru" ? "Открыть изображение в оригинале" : "View original image"}>
            <Image src={withBasePath(`/screens/${preview.file}`)} alt={preview[language]} width={1800} height={1200} className="h-auto max-h-[74dvh] w-auto max-w-full rounded-lg object-contain" />
          </a>
        </div>
      </dialog>
    </>
  );
}
