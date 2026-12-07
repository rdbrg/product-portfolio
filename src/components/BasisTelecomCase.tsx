"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { EditorialCase } from "@/components/EditorialCase";
import { basisMaterials, basisStudy } from "@/data/basisTelecomCase";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/lib/language";
import { withBasePath } from "@/lib/paths";

export function BasisTelecomCase({ project }: { project: Project }) {
  const { language } = useLanguage();
  const t = basisStudy[language];
  const dialog = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState<(typeof basisMaterials)[number]["screens"][number] | null>(null);

  return (
    <EditorialCase
      project={project}
      exampleTitle={t.example}
      example={
        <ol className="space-y-5">
          {t.notes.map(({ label, text }) => (
            <li key={label} className="border-l-2 border-purple pl-4">
              <strong className="block text-xs text-ink/70">{label}</strong>
              <p className="mt-1 leading-relaxed">{text}</p>
            </li>
          ))}
        </ol>
      }
      chapters={t.chapters}
      materialsTitle={t.materials}
    >
      {basisMaterials.map((group) => (
        <section key={group.en} className="mt-8">
          <h3 className="mb-4 text-xl font-semibold tracking-tight">{group[language]}</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.screens.map((screen) => (
              <button
                key={screen.src}
                type="button"
                onClick={() => { setPreview(screen); dialog.current?.showModal(); }}
                aria-haspopup="dialog"
                className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 text-left transition hover:border-white/50 focus-visible:outline-purple"
              >
                <Image src={withBasePath(screen.src)} alt="" width={800} height={450} className="aspect-video w-full bg-white object-contain" />
                <span className="block px-4 py-3 text-sm font-semibold">{screen[language]}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
      <dialog
        ref={dialog}
        aria-label={preview?.[language]}
        onClose={() => setPreview(null)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        className="max-h-[92dvh] w-fit max-w-[94vw] rounded-2xl bg-ink p-0 text-paper backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        {preview && (
          <div className="p-3 sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold">{preview[language]}</p>
              <button type="button" onClick={() => dialog.current?.close()} className="rounded-full border border-white/30 px-4 py-2 text-sm focus-visible:outline-purple">
                {language === "ru" ? "Закрыть" : "Close"}
              </button>
            </div>
            <Image src={withBasePath(preview.src)} alt={preview[language]} width={1800} height={1200} className="h-auto max-h-[74dvh] w-auto max-w-full rounded-lg object-contain" />
          </div>
        )}
      </dialog>
    </EditorialCase>
  );
}
