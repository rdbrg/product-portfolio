"use client";

import { CaseSection } from "@/components/CaseSection";
import { CaseFigure } from "@/components/ProjectArtifacts";
import { slabaemPlusCase, slabaemPlusCaseEn } from "@/data/slabaemPlusCase";
import { useLanguage } from "@/lib/language";

// Both language editions use the same screen numbers, including the inserted figure 16.1.
const screenFiles: Record<string, string> = {
  "1": "Скрин 1 главная страница или общий экран «Слабаем!»..png",
  "2": "Скрин 2 лентакаталог объявлений..png",
  "3": "Скрин 3 экран карточки объявления..png",
  "4": "Скрин 4 экран тарифов.png",
  "5": "Скрин 5 экран, где виден Plus-логотип или Plus-состояние пользователя..png",
  "6": "Скрин 6 форма создания объявления у Free с лимитом фото 3..png",
  "7": "Скрин 7 экран с ограничением по количеству опубликованных объявлений..png",
  "8": "Скрин 8 экран сохраненных поисковрадаров у Free..png",
  "9": "Скрин 9 экран подписки с формулировкой преимуществ без обещаний топа.png",
  "10": "Скрин 10 пример спокойного upsell-сообщения в интерфейсе..png",
  "11": "Скрин 11 обзор преимуществ Plus для активных пользователей сервиса.png",
  "12": "Скрин 12 сравнение Free и Plus.png",
  "13": "Скрин 13 активная Plus-подписка в интерфейсе как подтверждение оплаченного состояния.png",
  "14": "Скрин 14 список объявлений во Free-версии, где пользователь приближается к лимиту.png",
  "15": "Скрин 15 ограничение на публикации объясняет причину блокировки следующего объявления.png",
  "16": "Скрин 16 Plus снимает лимит и позволяет вести несколько поисков параллельно.png",
  "16.1": "upsell при редактировании объясняет, что Plus снимает ограничение 3 днями.png",
  "17": "Скрин 17 счетчик фото во Free-версии заранее показывает доступный лимит.png",
  "18": "Скрин 18 увеличенный лимит Plus помогает подробнее показать проект или инструмент.png",
  "19": "Скрин 19 объявление с большим количеством фото повышает доверие к автору.png",
  "20": "Скрин 20 Free-интерфейс с рекламным блоком показывает источник визуального шума.png",
  "21": "Скрин 21 Plus-версия убирает рекламу и делает частое использование спокойнее.png",
  "22": "Скрин 22 собственный закреп остается видимым, чтобы пользователь контролировал продвижение.png",
  "23": "Скрин 23 Free-лимит на сохраненные поиски показывает базовые возможности радаров.png",
  "24": "Скрин 24 Plus расширяет количество радаров для нескольких параллельных запросов.png",
  "25": "Скрин 25 digest-уведомление возвращает пользователя без необходимости вручную проверять сайт.png",
  "28": "результат AI помогает быстрее получить заголовок и описание для редактирования.png",
  "30": "upsell появляется при лимите объявлений и связывает Plus с конкретной задачей.png",
  "37": "Скрин 37 платежная воронка помогает найти потери между стартом оплаты и успешной покупкой.png",
};

export function SlabaemPlusCase() {
  const { language } = useLanguage();
  const blocks = language === "ru" ? slabaemPlusCase : slabaemPlusCaseEn;
  const firstGallery = blocks.findIndex(block => block.type === "screens");
  return blocks.map((block, index) => {
    if (block.type === "intro") return <div className="pc-intro" key={index}><h2>{block.title}</h2><p>{block.subtitle}</p></div>;
    if (block.type === "screens") return (
      <div key={index} id={index === firstGallery ? "case-evidence" : undefined}
        className={`pc-gallery${block.items.length === 1 ? " pc-gallery-single" : ""}`}>
        {block.items.map(label => {
          const number = /^(?:Скрин|Screen) (\d+(?:\.\d+)?):/.exec(label)?.[1];
          const file = number && screenFiles[number];
          return file ? <CaseFigure key={file} src={`/screens/${file}`} title={label} /> : <p key={label}>{label}</p>;
        })}
      </div>
    );
    const source = slabaemPlusCase[index];
    const heading = source.type === "section" ? source.title : "";
    const id = heading === "Ключевое решение" ? "case-decision" : heading === "Первые данные после запуска" ? "case-results" : undefined;
    return <CaseSection key={index} id={id} title={block.title} items={block.items} paragraphs={block.paragraphs}
      image={block.image ? { src: block.image, title: block.title } : undefined} />;
  });
}
