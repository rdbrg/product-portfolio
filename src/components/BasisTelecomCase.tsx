"use client";

import { CaseSection } from "@/components/CaseSection";
import { CaseFigure } from "@/components/ProjectArtifacts";
import { basisTelecomCase, basisTelecomCaseEn } from "@/data/basisTelecomCase";
import { useLanguage } from "@/lib/language";

const realScreens: Record<string, string> = {
  home: "/screens/bazis/Главная страница.png",
  search: "/screens/bazis/Страница поиска.png",
  product: "/screens/bazis/Страница товара.png",
  buyerAccount: "/screens/bazis/Личный кабинет покупателя.png",
  orders: "/screens/bazis/Страница заказов.png",
  checkout: "/screens/bazis/Оформление заказа.png",
  backofficeProducts: "/screens/bazis/Страница с товарами.png",
  addProduct: "/screens/bazis/Добавление товара.png",
  buyerCompany: "/screens/bazis/Карточка компании покупателя.png",
  activeOrders: "/screens/bazis/Активные заказы.png",
  moderation: "/screens/bazis/Заявки на модерацию.png",
  contentFilters: "/screens/bazis/Фильтры для работы с контентом.png",
  factoryCoefficients: "/screens/bazis/Настройка коэффециентов фабрик.png",
  sellerProducts: "/screens/bazis/Список заведенных товаров.png",
  productImport: "/screens/bazis/Импорт товаров из файла.png",
  finances: "/screens/bazis/Финансы, выписки.png",
  documents: "/screens/bazis/Работа с документооборотом.png",
  salesStats: "/screens/bazis/Статистика по продажам.png",
  auctions: "/screens/bazis/Система участия в аукционах.png",
  reviews: "/screens/bazis/Работа с отзывами покупателей.png",
  shipments: "/screens/bazis/Управление отправками.png",
  ads: "/screens/bazis/Рекламный кабинет продавца.png",
  knowledgePortal: "/screens/knowlegeportal/обучающий портал.png",
  cjm: "/screens/cjm-grid-container.jpg",
};

export function BasisTelecomCase() {
  const { language } = useLanguage();
  const blocks = language === "ru" ? basisTelecomCase : basisTelecomCaseEn;
  const firstGallery = blocks.findIndex(block => block.type === "screens");
  return blocks.map((block, index) => {
    if (block.type === "intro") return <div className="pc-intro" key={index}><h2>{block.title}</h2><p>{block.subtitle}</p></div>;
    if (block.type === "screens") return (
      <div key={index} id={index === firstGallery ? "case-evidence" : undefined}
        className={`pc-gallery${block.items.length === 1 ? " pc-gallery-single" : ""}`}>
        {block.items.map(({ key, label }) => <CaseFigure key={key} src={realScreens[key]} title={label[language]} />)}
      </div>
    );
    const source = basisTelecomCase[index];
    const heading = source.type === "section" ? source.title : "";
    const id = heading === "Почему в MVP вошли заказы, а не реклама" ? "case-decision" : heading === "Результаты" ? "case-results" : undefined;
    return <CaseSection key={index} id={id} title={block.title} items={block.items} paragraphs={block.paragraphs}
      image={block.image && { src: realScreens[block.image.key], title: block.image.label[language] }} />;
  });
}
