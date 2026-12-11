"use client";

import { ProjectNarrative } from "@/components/CaseSection";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/lib/language";

export function AromatnyMirCase({ project }: { project: Project }) {
  const { language } = useLanguage();
  const ru = language === "ru";
  return <ProjectNarrative study={project.caseStudy}
    cjmTitle={ru ? "CJM: путь выбора товара" : "CJM: Product selection journey"}
    resultsTitle={ru ? "Что изменилось в A/B-тесте" : "What changed in the A/B test"}
    resultsNote={ru
      ? "За 14 дней трафик каталога и карточек товара разделили поровну между двумя вариантами. Ниже показана разница в процентных пунктах, а не относительный рост. Размер групп и исходные конверсии в этом кейсе не приведены."
      : "Catalogue and product-page traffic was split evenly between two variants for 14 days. The figures below are percentage-point differences, not relative increases. Group sizes and baseline conversion rates are not reported here."}
    figures={{
      role: {
        id: "case-evidence", src: "/screens/aromatnymir/Главная страница.png",
        title: ru ? "Главная страница: вход в e-commerce-сценарий и переход к каталогу." : "Home page: entry point into the e-commerce scenario and transition to the catalogue.",
      },
      cjm: {
        src: "/screens/aromatnymir/Каталог.png",
        title: ru ? "Каталог: поиск, категории и фильтры как основа выбора товара." : "Catalogue: search, categories, and filters as the foundation for product selection.",
      },
      validation: {
        src: "/screens/aromatnymir/Карточка товара.png",
        title: ru ? "Карточка товара: цена, наличие, характеристики и следующий шаг к покупке." : "Product page: price, availability, characteristics, and the next step toward purchase.",
      },
    }}
  />;
}
