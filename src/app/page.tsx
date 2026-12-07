"use client";

import Image from "next/image";
import Link from "next/link";
import { MockProjectPreview } from "@/components/MockProjectPreview";
import { RandomEmojiSet } from "@/components/RandomEmojiSet";
import { personalProjects } from "@/data/personalProjects";
import { productProjects } from "@/data/projects";
import { useLanguage } from "@/lib/language";
import { withBasePath } from "@/lib/paths";

const content = {
  ru: {
    hero: {
      name: "Вадим Родберг",
      before: "Проектирую продукты, где ИИ помогает,",
      accent: "а решает человек.",
      detail: "7 лет в продуктовом дизайне: B2B, внутренние сервисы и e-commerce. Определяю, что можно автоматизировать, где нужна проверка человеком и как узнать, помогла ли функция в реальной задаче.",
      link: "Смотреть кейсы",
    },
    skillsTitle: "Как я работаю",
    toolsTitle: "Инструменты в работе",
    tools: [
      { name: "Dovetail + ChatGPT", use: "В Dovetail отмечаю цитаты из интервью, с ChatGPT формулирую гипотезы для проверки." },
      { name: "Miro AI", use: "Группирую стикеры после воркшопа. С командой превращаем темы в карту пути пользователя." },
      { name: "Figma Agent + Figma Make", use: "С агентом собираю варианты экрана в Figma, а в Make проверяю, как сценарий работает в прототипе." },
      { name: "Cursor + Figma MCP", use: "Подключаю макет к Cursor: агент берёт компоненты и отступы из Figma, я сверяю вёрстку с оригиналом." },
      { name: "Maze + Amplitude", use: "В Maze вижу, на каком шаге люди застревают в прототипе. После запуска проверяю этот шаг в воронке Amplitude." },
      { name: "Kaiten AI", use: "После дизайн-ревью получаю черновики задач из обсуждения. Уточняю критерии приёмки и переношу карточки на доску." },
    ],
    skillsIntro: "Самостоятельно веду дизайн продукта от идеи до запуска: формулирую концепцию, проектирую сценарии и собираю интерактивные прототипы. После релиза проверяю, как решением пользуются в работе.",
    channel: {
      eyebrow: "Telegram-канал",
      title: "Пишу о UX и продуктовой логике",
      text: "Разбираю интерфейсные решения, которые кажутся мелочами, но влияют на весь продукт: поведение пользователей, метрики и бизнес. UX без магии и вкусовщины.",
      link: "Читать Rodberg Design",
    },
    casesTitle: "Продуктовые кейсы",
    personalProjects: {
      eyebrow: "Некоммерческие эксперименты",
      title: "Личные проекты с ИИ",
    },
    experienceTitle: "Опыт",
    finalBefore: "Открыт к",
    finalAccent1: "роли Senior Product Designer",
    finalMiddle: "в",
    finalAccent2: "продуктовой",
    finalAfter: "команде",
    footerName: "Вадим Родберг, Senior Product Designer",
    footerMeta: "Россия, Санкт-Петербург · Русский — родной · Английский — A2",
    skills: [
      { title: "От гипотезы к интерфейсу", text: "В Базис Телеком ИИ помогал мне формулировать гипотезы по интервью. Для трёх рабочих мест маркетплейса я собрал общую дизайн-систему из 40+ компонентов." },
      { title: "Задаю границы автоматизации", text: "Проектирую не только удачный ответ: что спросить, если данных мало, кому передать сложный случай и как дать человеку проверить черновик до публикации." },
      { title: "Проверяю, что изменилось", text: "Для генерации важна публикация после правок, а не нажатие кнопки. Для интернет-магазина сравниваю шаги до корзины в A/B-тесте." },
    ],
    experience: [
      {
        role: "Старший продуктовый дизайнер (System Design & UX)",
        company: "ROSSKO",
        period: "Февраль 2024 — Май 2026",
        text: "Спроектировал AI-помощника для работы с документами в 1С: от вопроса сотрудника до подсказки по регламенту или передачи специалисту. В основе диалогов были реальные процессы возврата, роли и статусы внутренних сервисов.",
      },
      {
        role: "Старший продуктовый дизайнер (UX / UI)",
        company: "Базис Телеком",
        period: "Август 2020 — Февраль 2024",
        text: "Спроектировал B2B-маркетплейс, кабинет продавца и бэкофис. В начале 2024 года стал использовать ИИ для расшифровки интервью и подготовки черновиков гипотез и пользовательских историй.",
      },
      {
        role: "Продуктовый дизайнер (UX / UI)",
        company: "Ароматный мир",
        period: "Июнь 2019 — Август 2020",
        text: "Переработал каталог и карточку товара: сделал заметнее цену, наличие и выбор магазина. Проверил в A/B-тесте, как изменения повлияли на добавление в корзину и переход к оформлению.",
      },
      {
        role: "Основатель и продуктовый дизайнер",
        company: "Слабаем! · собственный продукт",
        period: "С 2023 года",
        text: "Спроектировал и разработал сервис для музыкантов. В подписке Plus запустил AI-черновик объявления и отслеживал, сколько черновиков авторы редактируют и публикуют.",
      },
    ],
  },
  en: {
    hero: {
      name: "Vadim Rodberg",
      before: "I design products where AI helps",
      accent: "and people decide.",
      detail: "Seven years in product design across B2B, internal tools and e-commerce. I decide what to automate, where people need to review the result and how to tell whether a feature helped them do the work.",
      link: "Explore the cases",
    },
    skillsTitle: "How I work",
    toolsTitle: "Tools I use",
    tools: [
      { name: "Dovetail + ChatGPT", use: "I tag interview quotes in Dovetail and use ChatGPT to turn observations into hypotheses I can test." },
      { name: "Miro AI", use: "I cluster sticky notes after a workshop, then map the user journey with the team." },
      { name: "Figma Agent + Figma Make", use: "I explore screen layouts with the agent in Figma and use Make to try the flow in a working prototype." },
      { name: "Cursor + Figma MCP", use: "I connect the design to Cursor so the agent can use components and spacing from Figma. I check the build against the original." },
      { name: "Maze + Amplitude", use: "Maze shows me where people get stuck in a prototype. After launch, I check the same step in an Amplitude funnel." },
      { name: "Kaiten AI", use: "I turn design review notes into draft tasks, refine the acceptance criteria and add the cards to the team board." },
    ],
    skillsIntro: "I take product design from an idea to launch: I shape the concept, map the flows and build interactive prototypes. After release, I check how people use what I designed.",
    channel: {
      eyebrow: "Telegram channel",
      title: "I write about UX and product logic",
      text: "I examine familiar interface decisions, UX anti-patterns, and their hidden consequences for users and businesses.",
      link: "Read Rodberg Design",
    },
    casesTitle: "Product cases",
    personalProjects: {
      eyebrow: "Non-commercial experiments",
      title: "Personal AI projects",
    },
    experienceTitle: "Experience",
    finalBefore: "Open to a",
    finalAccent1: "Senior Product Designer role",
    finalMiddle: "in a",
    finalAccent2: "product-led",
    finalAfter: "team",
    footerName: "Vadim Rodberg, Senior Product Designer",
    footerMeta: "Russia, Saint Petersburg · Russian — native · English — A2",
    skills: [
      { title: "From hypothesis to interface", text: "At Bazis Telecom, AI helped me draft hypotheses from interviews. I built a design system of over 40 components for the marketplace’s three workspaces." },
      { title: "Set limits on automation", text: "I design for more than a good answer: what to ask when details are missing, when to involve a specialist and how an author can check a draft before publishing." },
      { title: "Measure what changed", text: "For a writing tool, I look at drafts people edit and publish, not clicks on Generate. For a store, I compare the steps leading to the cart in an A/B test." },
    ],
    experience: [
      {
        role: "Senior Product Designer (System Design & UX)",
        company: "ROSSKO",
        period: "February 2024 — May 2026",
        text: "Designed an AI assistant for employees handling documents in 1C. I mapped the return workflow, roles and statuses, then designed conversations that led to a specific check or a handoff to a specialist.",
      },
      {
        role: "Senior Product Designer (UX / UI)",
        company: "Bazis Telecom",
        period: "August 2020 — February 2024",
        text: "Designed the B2B marketplace, seller workspace and back office. In early 2024 I started using AI to transcribe interviews and draft hypotheses and user stories.",
      },
      {
        role: "Product Designer (UX / UI)",
        company: "Aromatny Mir",
        period: "June 2019 — August 2020",
        text: "Redesigned the catalogue and product page to make pricing, availability and store selection easier to find. Tested how the changes affected add-to-cart and checkout-start rates.",
      },
      {
        role: "Founder and product designer",
        company: "Slabaem! · independent product",
        period: "2023 to present",
        text: "Designed and built a service for musicians. I launched AI listing drafts in the Plus subscription and tracked how many drafts authors edited and published.",
      },
    ],
  },
};

const accentClassName = "inline align-baseline font-normal leading-[inherit] tracking-[inherit] text-[inherit] text-purple";

export default function Home() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <main className="min-h-screen overflow-hidden text-[#f5f2ee]">
      <div className="relative z-10 mx-auto max-w-[96rem] space-y-20 px-6 pb-12 pt-28 sm:space-y-24 sm:px-10 sm:pt-36 lg:space-y-32 lg:px-16 lg:pb-16 lg:pt-40 xl:px-20">
      <section>
        <p className="mb-8 flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm font-semibold tracking-wide sm:mb-10 sm:text-base">
          <span>{t.hero.name}</span><span className="text-white/65">Senior Product Designer</span>
        </p>
        <h1 className="max-w-[22ch] text-balance text-[clamp(2.4rem,5vw,5rem)] font-medium leading-[1.03] tracking-[-0.045em]">
          {t.hero.before} <span className="text-purple">{t.hero.accent}</span>
        </h1>
        <p className="mt-8 max-w-[58ch] text-lg leading-relaxed text-white/75 sm:mt-10 sm:text-xl sm:leading-relaxed">{t.hero.detail}</p>
        <a href="#product-cases" className="mt-8 inline-flex items-center gap-2 border-b border-white/35 pb-1 font-semibold transition hover:border-purple focus-visible:outline-purple">{t.hero.link} <span aria-hidden="true">↓</span></a>
      </section>

      <section id="product-cases" className="scroll-mt-20 border-t border-white/15 pt-8 lg:pt-12">
        <h2 className="mb-8 text-[clamp(1.6rem,2.45vw,2.4rem)] font-normal tracking-tight lg:mb-12">{t.casesTitle}</h2>
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
          {productProjects.map((project) => (
            <article key={project.slug}>
              <MockProjectPreview project={project} size="wide" />
              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-white/75 sm:mt-6 sm:text-lg sm:leading-relaxed">{project.caseSummary[language]}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="personal-ai-projects" aria-labelledby="personal-ai-heading" className="max-w-5xl scroll-mt-24">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">{t.personalProjects.eyebrow}</p>
        <h2 id="personal-ai-heading" className="mt-2 text-xl font-medium tracking-tight sm:text-2xl">{t.personalProjects.title}</h2>
        <div className="mt-4 grid gap-2 md:grid-cols-3 md:gap-3">
          {personalProjects.map((project) => (
            <Link key={project.slug} href={`/experiments/${project.slug}`} className="group block rounded-xl border border-white/15 px-4 py-3 transition hover:border-white/35 hover:bg-white/5 focus-visible:outline-purple">
              <h3 className="flex items-baseline justify-between gap-3 text-base font-semibold">
                {project[language].title}
                <span aria-hidden="true" className="shrink-0 text-white/50 group-hover:text-white">→</span>
              </h3>
              <p className="mt-1 text-sm leading-snug text-white/65">{project[language].summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="how-i-work" className="scroll-mt-24">
        <h2 className="text-[clamp(1.6rem,2.45vw,2.35rem)] font-normal leading-none tracking-[-0.038em]">{t.skillsTitle}</h2>
        <p className="mb-8 mt-5 max-w-[64ch] text-lg leading-relaxed text-white/75 lg:mb-12 lg:text-xl lg:leading-relaxed">{t.skillsIntro}</p>
        <div className="grid gap-8 md:grid-cols-3 lg:gap-12">
          {t.skills.map((skill) => (
            <div key={skill.title} className="border-t border-white/20 pt-6">
              <h3 className="text-xl font-semibold tracking-tight">{skill.title}</h3>
               <p className="mt-3 max-w-[44ch] leading-relaxed text-white/70">{skill.text}</p>
            </div>
          ))}
        </div>
        <section id="design-tools" aria-labelledby="design-tools-heading" className="mt-12 scroll-mt-24 lg:mt-16">
          <h3 id="design-tools-heading" className="text-2xl font-semibold tracking-tight">{t.toolsTitle}</h3>
          <dl className="mt-6 grid gap-x-12 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.tools.map((tool) => (
              <div key={tool.name} className="border-t border-white/15 pt-4">
                <dt className="font-semibold">{tool.name}</dt>
                <dd className="mt-2 max-w-[44ch] text-sm leading-relaxed text-white/70">{tool.use}</dd>
              </div>
            ))}
          </dl>
        </section>
      </section>

      <section>
        <a
          href="https://t.me/RodbergDesign"
          target="_blank"
          rel="noreferrer"
          className="group relative block overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#1d1d1d]/80 transition hover:border-purple/50 hover:bg-[#242024]/80"
        >
          <div className="pointer-events-none relative aspect-[3/1] transition duration-500 group-hover:scale-[1.03] md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-1/2">
            <Image
              src={withBasePath("/rodberg-design-channel.png")}
              alt=""
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover object-center opacity-70 md:[mask-image:linear-gradient(to_right,transparent,black_40%)]"
            />
          </div>
          <div className="relative z-10 p-6 sm:p-9 md:w-3/5 lg:p-12">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple">{t.channel.eyebrow}</p>
            <div className="mt-5">
              <h2 className="text-[clamp(1.6rem,2.45vw,2.35rem)] font-semibold leading-tight tracking-[-0.03em]">{t.channel.title}</h2>
              <p className="mt-4 max-w-[48ch] text-lg leading-8 text-white/70">{t.channel.text}</p>
            </div>
            <span className="mt-6 inline-block text-lg font-semibold text-white transition group-hover:text-purple lg:mt-8">{t.channel.link} →</span>
          </div>
        </a>
      </section>

      <section>
        <h2 className="mb-8 text-[clamp(1.6rem,2.45vw,2.4rem)] font-normal leading-none tracking-[-0.038em] lg:mb-12">{t.experienceTitle}</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:gap-10">
          {t.experience.map((item) => (
            <article key={`${item.company}-${item.role}`} className="rounded-[1.75rem] bg-[#1d1d1d] px-6 py-8 sm:p-8 lg:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple">{item.period}</p>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight lg:text-3xl">{item.role}</h3>
              <p className="mt-2 text-xl font-semibold text-white/50">{item.company}</p>
              <p className="mt-6 max-w-[56ch] text-lg leading-8 text-white/70 lg:mt-8">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="max-w-[980px] text-[clamp(1.75rem,3.25vw,3.15rem)] font-medium leading-[1.14] tracking-[-0.018em]">
          {t.finalBefore} <span className={accentClassName}>{t.finalAccent1}</span>
          <RandomEmojiSet seed="team" />
          <br />{t.finalMiddle} <span className={accentClassName}>{t.finalAccent2}</span> {t.finalAfter}
        </h2>
      </section>

      <footer className="flex flex-col gap-5 border-t border-white/15 pt-8 text-white/45 lg:pt-12">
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
