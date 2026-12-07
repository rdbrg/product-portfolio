"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { EditorialCase } from "@/components/EditorialCase";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/lib/language";
import { withBasePath } from "@/lib/paths";

const productScreen = { file: "Карточка товара.png", ru: "Карточка товара", en: "Product page" };
const screens = [
  { file: "Главная страница.png", ru: "Главная страница", en: "Storefront" },
  { file: "Каталог.png", ru: "Каталог и подбор", en: "Catalogue navigation" },
  productScreen,
];

const copy = {
  ru: {
    example: "Есть ли бутылка в моём магазине?", open: "Открыть экран целиком",
    caption: "Под кнопкой «В корзину» видно, в скольких магазинах есть товар. Чтобы узнать остаток по своему адресу, покупателю предлагают выбрать магазин.",
    research: "Где прерывался выбор", solution: "Что я поменял на двух экранах", validation: "Как проверяли изменения", results: "Что изменилось в цифрах",
    gallery: "Экраны магазина", note: "Главная, каталог и карточка показывают путь покупателя. Это иллюстрации интерфейса, а не сравнение вариантов A и B.", close: "Закрыть", original: "Открыть оригинал",
  },
  en: {
    example: "Is this bottle in stock at my store?", open: "View the full screen",
    caption: "Below “Add to cart”, the page shows how many stores carry the item. To check the quantity at a specific location, the shopper is prompted to choose a store.",
    research: "Where shoppers stopped", solution: "What I changed on the two screens", validation: "How we tested the changes", results: "What the numbers showed",
    gallery: "Store screens", note: "The storefront, catalogue and product page illustrate the shopping journey. These screens are not a comparison of the A and B variants.", close: "Close", original: "Open original image",
  },
};

const imagePath = (file: string) => withBasePath(`/screens/aromatnymir/${file}`);

export function AromatnyMirCase({ project }: { project: Project }) {
  const { language } = useLanguage();
  const t = copy[language];
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(productScreen);

  function openScreen(screen: typeof productScreen) {
    setSelected(screen);
    dialog.current?.showModal();
  }

  return (
    <>
      <EditorialCase
        project={project}
        exampleTitle={t.example}
        example={
          <>
            <button type="button" onClick={() => openScreen(productScreen)} aria-haspopup="dialog" className="group block w-full text-left focus-visible:outline-purple">
              <span className="relative block aspect-[7/5] overflow-hidden rounded-xl border border-ink/10 bg-white">
                {/* Crop the purchase panel out of the full desktop screenshot. */}
                <Image src={imagePath(productScreen.file)} alt="" width={2000} height={1327} priority sizes="(min-width: 1024px) 130vw, 260vw" className="absolute -left-[27%] -top-[51%] h-auto w-[286%] max-w-none" />
              </span>
              <span className="mt-3 inline-block text-sm font-semibold underline decoration-ink/35 underline-offset-4 group-hover:decoration-ink">{t.open}</span>
            </button>
            <p className="mt-4 border-t border-ink/20 pt-4 leading-relaxed text-ink/80">{t.caption}</p>
          </>
        }
        chapters={[
          { title: t.research, paragraphs: project.caseStudy.research },
          { title: t.solution, paragraphs: project.caseStudy.solution },
          { title: t.validation, paragraphs: project.caseStudy.validation },
          { title: t.results, paragraphs: project.caseStudy.results },
        ]}
        materialsTitle={t.gallery}
      >
        <p className="my-5 max-w-2xl leading-relaxed text-white/70">{t.note}</p>
        <div className="grid gap-4 sm:grid-cols-3">
          {screens.map((screen) => (
            <button key={screen.file} type="button" onClick={() => openScreen(screen)} aria-haspopup="dialog" className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 text-left hover:border-white/50 focus-visible:outline-purple">
              <Image src={imagePath(screen.file)} alt="" width={800} height={530} className="aspect-[3/2] w-full bg-white object-contain" />
              <span className="block px-4 py-3 text-sm font-semibold">{screen[language]}</span>
            </button>
          ))}
        </div>
      </EditorialCase>

      <dialog ref={dialog} aria-label={selected[language]} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }} className="max-h-[92dvh] w-fit max-w-[94vw] rounded-2xl bg-ink p-0 text-paper backdrop:bg-black/85 backdrop:backdrop-blur-sm">
        <div className="p-3 sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <strong className="text-sm">{selected[language]}</strong>
            <button type="button" onClick={() => dialog.current?.close()} className="rounded-full border border-white/30 px-4 py-2 text-sm focus-visible:outline-purple">{t.close}</button>
          </div>
          <Image src={imagePath(selected.file)} alt={selected[language]} width={2000} height={1327} className="h-auto max-h-[68dvh] w-auto max-w-full rounded-lg object-contain" />
          <a href={imagePath(selected.file)} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm underline underline-offset-4">{t.original}</a>
        </div>
      </dialog>
    </>
  );
}
