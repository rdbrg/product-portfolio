"use client";

import Image from "next/image";
import { MockProjectPreview } from "@/components/MockProjectPreview";
import { RandomEmojiSet } from "@/components/RandomEmojiSet";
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
    channel: {
      eyebrow: "Telegram-канал",
      title: "Пишу о UX и продуктовой логике",
      text: "Разбираю интерфейсные решения, которые кажутся мелочами, но влияют на весь продукт: поведение пользователей, метрики и бизнес. UX без магии и вкусовщины.",
      link: "Читать Rodberg Design",
    },
    casesTitle: "Продуктовые кейсы",
    experienceTitle: "Опыт",
    finalBefore: "Открыт к",
    finalAccent1: "роли Senior Product Designer",
    finalMiddle: "в",
    finalAccent2: "продуктовой",
    finalAfter: "команде",
    footerName: "Вадим Родберг, Senior Product Designer",
    footerMeta: "Россия, Санкт-Петербург · Русский — родной · Английский — A2",
    skills: [
      { title: "Начинаю с задачи", text: "Разбираю интервью и путь пользователя. С командой решаю, где нужен помощник, где достаточно подсказки, а какой шаг можно убрать совсем." },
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
    channel: {
      eyebrow: "Telegram channel",
      title: "I write about UX and product logic",
      text: "I examine familiar interface decisions, UX anti-patterns, and their hidden consequences for users and businesses.",
      link: "Read Rodberg Design",
    },
    casesTitle: "Product cases",
    experienceTitle: "Experience",
    finalBefore: "Open to a",
    finalAccent1: "Senior Product Designer role",
    finalMiddle: "in a",
    finalAccent2: "product-led",
    finalAfter: "team",
    footerName: "Vadim Rodberg, Senior Product Designer",
    footerMeta: "Russia, Saint Petersburg · Russian — native · English — A2",
    skills: [
      { title: "Start with the task", text: "I review interviews and map the user’s workflow. With the team, I decide where an assistant would help, where a hint is enough and which step we can remove entirely." },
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
      <div className="relative z-10">
      <section className="mx-auto max-w-[1800px] px-6 pb-12 pt-28 sm:px-10 sm:pb-16 sm:pt-36 lg:px-14">
        <p className="mb-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm font-semibold tracking-wide sm:text-base">
          <span>{t.hero.name}</span><span className="text-white/65">Senior Product Designer</span>
        </p>
        <h1 className="max-w-[22ch] text-balance text-[clamp(2.4rem,5vw,5rem)] font-medium leading-[1.03] tracking-[-0.045em]">
          {t.hero.before} <span className="text-purple">{t.hero.accent}</span>
        </h1>
        <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-white/75 sm:text-xl">{t.hero.detail}</p>
        <a href="#product-cases" className="mt-6 inline-flex items-center gap-2 border-b border-white/35 pb-1 font-semibold transition hover:border-purple focus-visible:outline-purple">{t.hero.link} <span aria-hidden="true">↓</span></a>
      </section>

      <section id="product-cases" className="mx-auto max-w-[1800px] scroll-mt-20 px-6 pb-12 sm:px-10 lg:px-14">
        <h2 className="mb-6 border-t border-white/15 pt-6 text-[clamp(1.6rem,2.45vw,2.4rem)] font-normal tracking-tight">{t.casesTitle}</h2>
        <div className="grid gap-x-7 gap-y-10 md:grid-cols-2">
          {productProjects.map((project) => (
            <article key={project.slug}>
              <MockProjectPreview project={project} size="wide" />
              <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-white/75 sm:text-lg">{project.caseSummary[language]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1800px] px-6 py-16 sm:px-10 lg:px-14">
        <h2 className="mb-8 text-[clamp(1.6rem,2.45vw,2.35rem)] font-normal leading-none tracking-[-0.038em]">{t.skillsTitle}</h2>
        <div className="grid gap-7 md:grid-cols-3">
          {t.skills.map((skill) => (
            <div key={skill.title} className="border-t border-white/20 pt-5">
              <h3 className="text-xl font-semibold tracking-tight">{skill.title}</h3>
              <p className="mt-2 max-w-[48ch] leading-relaxed text-white/70">{skill.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1800px] px-6 py-8 sm:px-10 lg:px-14">
        <a
          href="https://t.me/RodbergDesign"
          target="_blank"
          rel="noreferrer"
          className="group relative block overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#1d1d1d]/80 p-7 transition hover:border-purple/50 hover:bg-[#242024]/80 sm:p-9"
        >
          <div className="pointer-events-none absolute inset-y-0 right-0 w-2/3 transition duration-500 group-hover:scale-[1.03]">
            <Image
              src={withBasePath("/rodberg-design-channel.png")}
              alt=""
              fill
              sizes="67vw"
              className="object-cover object-center opacity-70 [mask-image:linear-gradient(to_right,transparent_0%,transparent_22%,black_48%,black_100%)]"
            />
          </div>
          <div className="relative z-10 max-w-[42%]">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-purple">{t.channel.eyebrow}</p>
            <div className="mt-5">
              <h2 className="text-[clamp(1.6rem,2.45vw,2.35rem)] font-semibold leading-tight tracking-[-0.03em]">{t.channel.title}</h2>
              <p className="mt-4 text-lg leading-8 text-white/62">{t.channel.text}</p>
            </div>
          </div>
          <span className="absolute bottom-7 right-7 z-10 text-right text-lg font-semibold text-white transition group-hover:text-purple sm:bottom-9 sm:right-9">
            {t.channel.link} →
          </span>
        </a>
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
