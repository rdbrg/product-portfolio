"use client";

import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { RandomEmojiSet } from "@/components/RandomEmojiSet";
import { personalProjects } from "@/data/personalProjects";
import { otherProjects, productProjects } from "@/data/projects";
import { useLanguage } from "@/lib/language";
import { withBasePath } from "@/lib/paths";

const content = {
  ru: {
    hero: {
      name: "Вадим Родберг",
      summary: "7 лет проектирую B2B-сервисы и интернет-магазины. Помогаю людям закупать оборудование, работать с документами и выбирать товары.",
      work: "Рабочие материалы / ROSSKO",
      caption: "Как разобрали обработку документов на события, роли и исключения",
      imageAlt: "Фрагмент схемы Event Storming: связанные события и альтернативные ветки процесса",
      all: "Смотреть все кейсы",
    },
    statement: {
      line1Before: "Проектирую",
      line1Accent1: "сложные продукты",
      line1Middle: "веду их",
      line1Accent2: "от discovery до запуска",
      line1After: "и развиваю",
      line1Accent3: "по метрикам",
      line2Before: "Влияю на",
      line2Accent1: "roadmap и приоритеты,",
      line2Middle: "синхронизирую",
      line2Accent2: "бизнес и команду",
      line2After: "и защищаю продуктовые решения",
    },
    skillsTitle: "Ключевые компетенции",
    channel: {
      eyebrow: "Telegram-канал",
      title: "Пишу о UX и продуктовой логике",
      text: "Разбираю интерфейсные решения, которые кажутся мелочами, но влияют на весь продукт: поведение пользователей, метрики и бизнес. UX без магии и вкусовщины.",
      link: "Читать Rodberg Design",
    },
    casesTitle: "Продуктовые кейсы",
    otherTitle: "Прочее",
    aiLabel: "Некоммерческие эксперименты",
    aiTitle: "Личные проекты с ИИ",
    toolsTitle: "Инструменты в работе",
    experienceTitle: "Опыт",
    finalBefore: "Открыт к",
    finalAccent1: "роли Senior Product Designer",
    finalMiddle: "в",
    finalAccent2: "продуктовой",
    finalAfter: "команде",
    footerName: "Вадим Родберг, Senior Product Designer",
    footerMeta: "Россия, Санкт-Петербург · Русский — родной · Английский — A2",
    skills: [
      "Продуктовая стратегия и системный UX",
      "Влияние на roadmap, MVP и post-MVP",
      "Фасилитация решений между бизнесом и командой",
      "Защита решений перед руководством",
      "UX-архитектура и сквозные сценарии",
      "Исследования, эксперименты и метрики",
      "Менторство дизайнеров",
      "Спецификации и передача в разработку",
    ],
    experience: [
      {
        role: "Старший продуктовый дизайнер (System Design & UX)",
        company: "ROSSKO",
        period: "Февраль 2024 — Май 2026",
        text: "Проектировал системную логику внутренних сервисов: связывал бизнес-правила, роли, статусы, ошибки и ограничения в сквозные сценарии и спецификации для разработки.",
      },
      {
        role: "Старший продуктовый дизайнер (UX / UI)",
        company: "Базис Телеком",
        period: "Август 2020 — Февраль 2024",
        text: "Спроектировал с нуля три связанных пространства B2B-платформы, разделял MVP и post-MVP, проводил CustDev и связывал потребности покупателей, продавцов и внутренних команд.",
      },
      {
        role: "Продуктовый дизайнер (UX / UI)",
        company: "Ароматный мир",
        period: "Июнь 2019 — Август 2020",
        text: "Улучшал ключевые точки e-commerce-воронки через анализ поведения, UX-гипотезы и A/B-тесты; сопровождал решения до релиза и оценки результата.",
      },
    ],
  },
  en: {
    hero: {
      name: "Vadim Rodberg",
      summary: "For seven years I’ve designed B2B services and online stores that help people buy equipment, handle documents and choose products.",
      work: "Working materials / ROSSKO",
      caption: "Mapping document workflows: events, roles and exceptions",
      imageAlt: "Detail from an event storming map showing connected events and alternative paths",
      all: "Browse all cases",
    },
    statement: {
      line1Before: "I design",
      line1Accent1: "complex products",
      line1Middle: "taking them",
      line1Accent2: "from discovery to launch",
      line1After: "and improving them",
      line1Accent3: "through metrics",
      line2Before: "I influence",
      line2Accent1: "roadmaps and priorities,",
      line2Middle: "align",
      line2Accent2: "business and delivery teams",
      line2After: "and defend product decisions",
    },
    skillsTitle: "Senior responsibilities",
    channel: {
      eyebrow: "Telegram channel",
      title: "I write about UX and product logic",
      text: "I examine familiar interface decisions, UX anti-patterns, and their hidden consequences for users and businesses.",
      link: "Read Rodberg Design",
    },
    casesTitle: "Product cases",
    otherTitle: "Other",
    aiLabel: "Non-commercial experiments",
    aiTitle: "Personal AI projects",
    toolsTitle: "Tools I use",
    experienceTitle: "Experience",
    finalBefore: "Open to a",
    finalAccent1: "Senior Product Designer role",
    finalMiddle: "in a",
    finalAccent2: "product-led",
    finalAfter: "team",
    footerName: "Vadim Rodberg, Senior Product Designer",
    footerMeta: "Russia, Saint Petersburg · Russian — native · English — A2",
    skills: [
      "Product strategy and systems UX",
      "Roadmap, MVP, and post-MVP influence",
      "Cross-functional decision facilitation",
      "Executive stakeholder communication",
      "UX architecture and end-to-end flows",
      "Research, experiments, and metrics",
      "Designer mentoring",
      "Specifications and engineering handoff",
    ],
    experience: [
      {
        role: "Senior Product Designer (System Design & UX)",
        company: "ROSSKO",
        period: "February 2024 — May 2026",
        text: "Designed the system logic of internal services, connecting business rules, roles, states, errors, and constraints into end-to-end flows and engineering-ready specifications.",
      },
      {
        role: "Senior Product Designer (UX / UI)",
        company: "Bazis Telecom",
        period: "August 2020 — February 2024",
        text: "Designed three connected B2B product spaces from scratch, scoped MVP and post-MVP work, ran CustDev, and aligned buyer, seller, and internal-team needs.",
      },
      {
        role: "Product Designer (UX / UI)",
        company: "Aromatny Mir",
        period: "June 2019 — August 2020",
        text: "Improved key e-commerce funnel decisions through behavior analysis, UX hypotheses, and A/B tests; supported solutions through release and impact review.",
      },
    ],
  },
};

const tools = [
  { name: "Dovetail + ChatGPT", ru: "Размечаю цитаты из интервью и превращаю наблюдения в гипотезы для проверки.", en: "I tag interview quotes and turn observations into hypotheses to test." },
  { name: "Miro AI", ru: "Группирую заметки после воркшопа. Вместе с командой использую их для карты пути пользователя.", en: "I group workshop notes, then use them with the team to map the user journey." },
  { name: "Figma Agent + Figma Make", ru: "Сравниваю варианты экрана и проверяю выбранный сценарий в интерактивном прототипе.", en: "I compare layouts and try the chosen flow in an interactive prototype." },
  { name: "Cursor + Figma MCP", ru: "Передаю в Cursor компоненты и отступы из Figma, затем сверяю вёрстку с макетом.", en: "I give Cursor access to Figma components and spacing, then check the implementation against the design." },
  { name: "Maze + Amplitude", ru: "В Maze нахожу шаг, на котором люди застревают. После запуска проверяю его в воронке Amplitude.", en: "I use Maze to find where people get stuck, then check that step in an Amplitude funnel after launch." },
  { name: "Kaiten AI", ru: "Готовлю черновики задач по итогам дизайн-ревью и уточняю критерии приёмки перед передачей команде.", en: "I draft tasks from design reviews and clarify acceptance criteria before handing them to the team." },
];

const accentClassName = "inline align-baseline font-normal leading-[inherit] tracking-[inherit] text-[inherit] text-purple";

export default function Home() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <main className="min-h-screen overflow-hidden text-[#f5f2ee]">
      <div className="relative z-10">
      <section className="mx-auto grid max-w-[1800px] items-center gap-10 px-6 pb-12 pt-28 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-14 lg:pb-20 lg:pt-36">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/70">Senior Product Designer</p>
          <h1 className="mt-4 text-[clamp(2.5rem,5.5vw,6rem)] font-medium leading-[1.02] tracking-[-0.045em]">{t.hero.name}</h1>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-white/80 sm:text-xl">{t.hero.summary}</p>
          <a href="#product-cases" className="mt-6 inline-flex items-center gap-2 rounded-sm py-2 font-semibold underline decoration-purple underline-offset-4 hover:decoration-current focus-visible:outline-purple">
            {t.hero.all} <span aria-hidden="true">↓</span>
          </a>
        </div>
        <Link href="/projects/rossko-enterprise-services" aria-labelledby="featured-caption" className="group min-w-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple">
          <figure>
            <div className="relative aspect-[2/1] overflow-hidden rounded-lg bg-white">
              <Image priority src={withBasePath("/screens/event storming.png")} alt={t.hero.imageAlt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="origin-[30%_45%] scale-[1.65] object-cover" />
            </div>
            <figcaption id="featured-caption" className="mt-4 border-l-2 border-purple pl-4">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/65">{t.hero.work}</span>
              <span className="mt-1 flex items-baseline justify-between gap-3 font-medium group-hover:underline">{t.hero.caption}<span aria-hidden="true">→</span></span>
            </figcaption>
          </figure>
        </Link>
      </section>

      <section id="product-cases" aria-labelledby="cases-title" className="mx-auto max-w-[1800px] scroll-mt-16 border-t border-white/15 px-6 py-12 sm:px-10 lg:px-14">
        <h2 id="cases-title" className="mb-8 text-[clamp(1.6rem,2.45vw,2.4rem)] tracking-tight">{t.casesTitle}</h2>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {productProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="relative mx-auto max-w-[1800px] px-6 py-14 sm:px-10 lg:px-14">
        <h2 className="relative z-10 max-w-[1120px] text-[clamp(1.55rem,2.85vw,2.7rem)] font-medium leading-[1.23] tracking-[-0.014em]">
          {t.statement.line1Before} <span className={accentClassName}>{t.statement.line1Accent1}</span>, {t.statement.line1Middle}{" "}
          <span className={accentClassName}>{t.statement.line1Accent2}</span> {t.statement.line1After} <span className={accentClassName}>{t.statement.line1Accent3}</span>
          <RandomEmojiSet seed="flow" />
          <br />
          <br />
          {t.statement.line2Before} <span className={accentClassName}>{t.statement.line2Accent1}</span> {t.statement.line2Middle}{" "}
          <span className={accentClassName}>{t.statement.line2Accent2}</span> {t.statement.line2After}
          <RandomEmojiSet seed="metrics" />
        </h2>
      </section>

      <section className="mx-auto max-w-[1800px] px-6 py-16 sm:px-10 lg:px-14">
        <h2 className="mb-8 text-[clamp(1.6rem,2.45vw,2.35rem)] font-normal leading-none tracking-[-0.038em]">{t.skillsTitle}</h2>
        <div className="flex flex-wrap gap-3">
          {t.skills.map((skill) => (
            <span key={skill} className="rounded-full border border-white/15 px-5 py-3 text-lg font-semibold text-white/68">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section id="telegram-channel" className="mx-auto max-w-[1800px] scroll-mt-16 px-6 py-8 sm:px-10 lg:px-14">
        <a
          href="https://t.me/RodbergDesign"
          target="_blank"
          rel="noreferrer"
          className="group relative block overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#1d1d1d]/80 p-5 transition hover:border-purple/50 hover:bg-[#242024]/80 focus-visible:outline-purple sm:p-7 md:p-9"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="relative z-10 text-xs font-semibold uppercase tracking-[0.16em] text-pink-400 md:text-sm">{t.channel.eyebrow}</p>
            <div className="pointer-events-none relative size-14 shrink-0 overflow-hidden rounded-lg md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-2/3 md:rounded-none">
              <Image
                src={withBasePath("/rodberg-design-channel.png")}
                alt=""
                fill
                sizes="(min-width: 768px) 67vw, 56px"
                className="object-cover md:opacity-70 md:[mask-image:linear-gradient(to_right,transparent_0%,transparent_22%,black_48%,black_100%)]"
              />
            </div>
          </div>
          <div className="relative mt-3 grid gap-5 md:mt-5 md:grid-cols-[42%_1fr] md:items-end">
            <div>
              <h2 className="text-balance text-[clamp(1.6rem,2.45vw,2.35rem)] font-semibold leading-tight tracking-[-0.03em]">{t.channel.title}</h2>
              <p className="mt-3 text-base leading-relaxed text-white/75 md:mt-4 md:text-lg md:leading-8">{t.channel.text}</p>
            </div>
            <span className="flex items-baseline justify-between gap-2 border-t border-white/15 pt-4 font-semibold text-white transition group-hover:text-pink-400 md:justify-self-end md:border-0 md:pt-0 md:text-lg">
              {t.channel.link} <span aria-hidden="true">→</span>
            </span>
          </div>
        </a>
      </section>

      <section className="mx-auto max-w-[1800px] px-6 py-20 sm:px-10 lg:px-14">
        <div className="mb-12 flex items-end justify-between gap-6">
          <h2 className="text-[clamp(1.6rem,2.45vw,2.4rem)] font-normal leading-none tracking-[-0.038em]">{t.otherTitle}</h2>
        </div>
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="personal-ai-projects" aria-labelledby="personal-ai-title" className="mx-auto max-w-[1800px] scroll-mt-20 px-6 py-16 sm:px-10 lg:px-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple">{t.aiLabel}</p>
        <h2 id="personal-ai-title" className="mb-8 mt-3 text-[clamp(1.6rem,2.45vw,2.4rem)] tracking-tight">{t.aiTitle}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {personalProjects.map((project) => (
            <Link key={project.slug} href={`/experiments/${project.slug}`} className="group rounded-[1.75rem] border border-white/10 bg-[#1d1d1d] p-6 transition hover:border-purple/50 focus-visible:outline-purple">
              <h3 className="flex items-baseline justify-between gap-4 text-xl font-semibold">{project[language].title}<span aria-hidden="true" className="text-purple">→</span></h3>
              <p className="mt-3 max-w-[50ch] leading-relaxed text-white/70">{project[language].summary}</p>
            </Link>
          ))}
        </div>
        <h3 className="mt-12 text-2xl font-semibold tracking-tight">{t.toolsTitle}</h3>
        <dl className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <div key={tool.name} className="border-t border-white/15 pt-4">
              <dt className="font-semibold">{tool.name}</dt>
              <dd className="mt-2 max-w-[48ch] leading-relaxed text-white/70">{tool[language]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-[1800px] px-6 py-20 sm:px-10 lg:px-14">
        <h2 className="mb-12 text-[clamp(1.6rem,2.45vw,2.4rem)] font-normal leading-none tracking-[-0.038em]">{t.experienceTitle}</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {t.experience.map((item) => (
            <article key={`${item.company}-${item.role}`} className="rounded-[1.75rem] bg-[#1d1d1d] p-7">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple">{item.period}</p>
              <h3 className="mt-5 text-3xl font-semibold tracking-tight">{item.role}</h3>
              <p className="mt-2 text-xl font-semibold text-white/50">{item.company}</p>
              <p className="mt-6 text-lg leading-8 text-white/62">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1800px] px-6 py-20 sm:px-10 lg:px-14">
        <h2 className="max-w-[980px] text-[clamp(1.75rem,3.25vw,3.15rem)] font-medium leading-[1.14] tracking-[-0.018em]">
          {t.finalBefore} <span className={accentClassName}>{t.finalAccent1}</span>
          <RandomEmojiSet seed="team" />
          <br />{t.finalMiddle} <span className={accentClassName}>{t.finalAccent2}</span> {t.finalAfter}
        </h2>
      </section>

      <footer className="mx-auto flex max-w-[1800px] flex-col gap-5 px-6 py-12 text-white/45 sm:px-10 lg:px-14">
        <p className="text-xl font-semibold text-white">{t.footerName}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-lg">
          <a className="transition hover:text-purple" href="mailto:vadimrodberg@gmail.com">
            vadimrodberg@gmail.com
          </a>
          <a className="transition hover:text-purple" href="tel:+79643371333">
            +7 964 337-13-33
          </a>
          <a className="transition hover:text-purple" href="https://t.me/VadimRodberg">
            Telegram
          </a>
        </div>
        <p>{t.footerMeta}</p>
      </footer>
      </div>
    </main>
  );
}
