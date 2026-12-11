"use client";

import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { personalProjects } from "@/data/personalProjects";
import { projects } from "@/data/projects";
import { useLanguage } from "@/lib/language";
import { withBasePath } from "@/lib/paths";

const copy = {
  ru: {
    folio: "Портфолио / 2019–2026", title: ["Продуктовый", "дизайнер"],
    intro: "Я Вадим Родберг. Семь лет проектирую B2B-сервисы и интернет-магазины: от схемы процесса до работающего интерфейса.",
    casesLink: "Смотреть кейсы", contactLink: "Связаться", figure: "Рис. 01", study: "Слои системы",
    projects: "Продуктовые кейсы", register: "Индекс работ", casesNote: "Четыре задачи: системный UX, маркетплейс, розница и подписка.",
    experience: "Опыт и подход", practice: "Практика", bio: "Связываю правила бизнеса с действиями людей. На этапе исследований разбираю роли и ограничения, затем проверяю решения в прототипах и сопровождаю их до запуска.",
    history: [
      ["2024–2026", "ROSSKO", "Старший продуктовый дизайнер", "Проектировал внутренние сервисы: описывал статусы, исключения и восстановление после ошибок в документообороте."],
      ["2020–2024", "Базис Телеком", "Старший продуктовый дизайнер", "Спроектировал три связанных пространства B2B-платформы. Проводил интервью, определял границы MVP и готовил решения к разработке."],
      ["2019–2020", "Ароматный мир", "Продуктовый дизайнер", "Проверял гипотезы в каталоге и карточке товара через анализ поведения и A/B-тесты."],
    ],
    lab: "Личные эксперименты", labLabel: "Лаборатория", labIntro: "Некоммерческие проекты с ИИ. Проверяю, как модель справляется с реальной задачей и где человеку нужен контроль.",
    tools: "Инструменты в работе", channel: "Заметки о дизайне", channelText: "В Rodberg Design разбираю, как небольшие решения в интерфейсе влияют на поведение людей и продуктовые метрики.", channelLink: "Читать канал",
    contact: "Контакты", contactHeadline: "Открыт к роли Senior Product Designer в продуктовой команде.", location: "Санкт-Петербург, Россия", phone: "Телефон",
  },
  en: {
    folio: "Portfolio / 2019–2026", title: ["Product", "designer"],
    intro: "I’m Vadim Rodberg. For seven years I’ve designed B2B services and online stores, from mapping workflows to shipping interfaces.",
    casesLink: "Explore cases", contactLink: "Get in touch", figure: "Fig. 01", study: "System layers",
    projects: "Product cases", register: "Work index", casesNote: "Four problems across systems UX, marketplaces, retail and subscriptions.",
    experience: "Experience & approach", practice: "Practice", bio: "I connect business rules to the actions people take. I map roles and constraints during discovery, test decisions in prototypes and work with engineers through launch.",
    history: [
      ["2024–2026", "ROSSKO", "Senior Product Designer", "Designed internal services, documenting states, exceptions and recovery paths in regulated document workflows."],
      ["2020–2024", "Bazis Telecom", "Senior Product Designer", "Designed three connected B2B workspaces. Interviewed users, scoped the MVP and prepared designs for engineering."],
      ["2019–2020", "Aromatny Mir", "Product Designer", "Tested catalogue and product-page hypotheses through behaviour analysis and A/B tests."],
    ],
    lab: "Personal experiments", labLabel: "Laboratory", labIntro: "Non-commercial AI projects. I test how a model handles a real task and where people need to stay in control.",
    tools: "Tools in practice", channel: "Design notes", channelText: "On Rodberg Design I look at small interface decisions and their consequences for people and product metrics.", channelLink: "Read the channel",
    contact: "Contact", contactHeadline: "Open to a Senior Product Designer role on a product team.", location: "Saint Petersburg, Russia", phone: "Phone",
  },
};

const tools = [
  ["Dovetail + ChatGPT", "Размечаю интервью и формулирую гипотезы.", "Tagging interviews and forming hypotheses."],
  ["Miro AI", "Собираю заметки воркшопов в карту пути.", "Turning workshop notes into a journey map."],
  ["Figma Agent + Figma Make", "Сравниваю варианты и проверяю прототипы.", "Comparing layouts and testing prototypes."],
  ["Cursor + Figma MCP", "Сверяю реализацию с макетом.", "Checking the implementation against the design."],
  ["Maze + Amplitude", "Нахожу проблемный шаг и проверяю воронку после запуска.", "Finding a sticking point and checking the funnel after launch."],
  ["Kaiten AI", "Уточняю задачи и критерии приёмки.", "Refining tasks and acceptance criteria."],
];

function SectionMark({ number, children }: { number: string; children: React.ReactNode }) {
  return <p className="section-mark micro"><span>{number}</span><span aria-hidden="true">/</span>{children}</p>;
}

export default function Home() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <main className="page-grid folio-home">
      <section className="folio-hero" aria-labelledby="hero-title">
        <div className="hero-text">
          <p className="hero-kicker micro"><span aria-hidden="true" />{t.folio}</p>
          <h1 id="hero-title">{t.title[0]}<br />{t.title[1]}<span className="accent-dot">.</span></h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="primary-link" href="#product-cases">{t.casesLink}<span aria-hidden="true">↓</span></a>
            <a className="quiet-link" href="#contact">{t.contactLink}<span aria-hidden="true">↘</span></a>
          </div>
        </div>
        <figure className="study-plate" aria-hidden="true">
          <div className="plate-top micro"><span>VR / SYS</span><span>001</span></div>
          <Image className="study-image" src={withBasePath("/system-study.svg")} alt="" width={460} height={300} priority unoptimized />
          <figcaption><span className="micro">{t.figure}</span><span>{t.study}</span><i aria-hidden="true" /></figcaption>
        </figure>
      </section>

      <section className="folio-section" id="product-cases" aria-labelledby="cases-title">
        <SectionMark number="01">{t.register}</SectionMark>
        <div className="section-head"><h2 id="cases-title">{t.projects}</h2><p>{t.casesNote}</p></div>
        <div className="case-index">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
      </section>

      <section className="folio-section split-section" id="experience" aria-labelledby="experience-title">
        <div><SectionMark number="02">{t.practice}</SectionMark><h2 id="experience-title">{t.experience}</h2><p className="section-intro">{t.bio}</p></div>
        <ol className="experience-list">{t.history.map(([year, company, role, description]) => (
          <li key={company}><p className="year-label">{year}</p><div><h3>{company}</h3><p className="role-label">{role}</p><p className="row-description">{description}</p></div></li>
        ))}</ol>
      </section>

      <section className="folio-section split-section" id="personal-ai-projects" aria-labelledby="lab-title">
        <div><SectionMark number="03">{t.labLabel}</SectionMark><h2 id="lab-title">{t.lab}</h2><p className="section-intro">{t.labIntro}</p></div>
        <div><ul className="lab-list">{personalProjects.map((project, index) => (
          <li key={project.slug}><Link href={`/experiments/${project.slug}`}><span className="lab-number micro">L / 0{index + 1}</span><div><h3>{project[language].title}</h3><p className="row-description">{project[language].summary}</p></div><span aria-hidden="true" className="row-arrow">→</span></Link></li>
        ))}</ul>
          <details className="tools-list"><summary>{t.tools}<span aria-hidden="true" /></summary><dl>{tools.map(([name, ru, en]) => <div key={name}><dt>{name}</dt><dd>{language === "ru" ? ru : en}</dd></div>)}</dl></details>
        </div>
      </section>

      <aside id="telegram-channel" className="channel-note"><span className="micro">Rodberg Design</span><div><h2>{t.channel}</h2><p>{t.channelText}</p></div><a className="quiet-link" href="https://t.me/RodbergDesign">{t.channelLink} <span aria-hidden="true">↗</span></a></aside>

      <footer className="folio-section contact-section" id="contact">
        <div><SectionMark number="04">{t.contact}</SectionMark><h2>{t.contactHeadline}</h2><p className="section-intro">{t.location}</p></div>
        <Image className="contact-portrait" src={withBasePath("/vadim-portrait.webp")} alt={language === "ru" ? "Вадим Родберг" : "Vadim Rodberg"} width={480} height={480} />
        <address className="contact-list">
          <a href="mailto:vadimrodberg@gmail.com"><span>Email</span>vadimrodberg@gmail.com <span aria-hidden="true">↗</span></a>
          <a href="https://t.me/VadimRodberg"><span>Telegram</span>@VadimRodberg <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/vadim-rodberg/"><span>LinkedIn</span>Vadim Rodberg <span aria-hidden="true">↗</span></a>
          <a href="tel:+79643371333"><span>{t.phone}</span>+7 964 337-13-33 <span aria-hidden="true">↗</span></a>
        </address>
      </footer>
    </main>
  );
}
