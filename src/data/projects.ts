export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  caseSummary: Record<"ru" | "en", string>;
  category: "product" | "other";
  industry: string;
  company: string;
  year: string;
  categoryTag: string | Partial<Record<"ru" | "en", string>>;
  website?: string;
  accent: string;
  problem: string;
  role: string;
  process: string;
  cornerCases: string;
  result: string;
  tags: string[];
  screens: number;
  previewImage?: string;
  i18n?: {
    ru?: Partial<Pick<Project, "title" | "shortTitle" | "industry" | "company" | "year" | "problem" | "role" | "process" | "cornerCases" | "result" | "tags">>;
    en?: Partial<Pick<Project, "title" | "shortTitle" | "industry" | "company" | "year" | "problem" | "role" | "process" | "cornerCases" | "result" | "tags" | "screensIntro" | "caseStudy">>;
  };
  screensIntro?: string;
  artifacts?: {
    title: string;
    subtitle: string;
    caption: string;
    image?: string;
    type: "process-map" | "event-storming" | "experience-map";
    i18n?: {
      ru?: Partial<Pick<NonNullable<Project["artifacts"]>[number], "title" | "subtitle" | "caption">>;
      en?: Partial<Pick<NonNullable<Project["artifacts"]>[number], "title" | "subtitle" | "caption">>;
    };
  }[];
  caseStudy: {
    context: string[];
    role: string[];
    problemUser: string[];
    problemBusiness: string[];
    research: string[];
    cjm?: string[];
    hypothesis: string[];
    solution: string[];
    validation: string[];
    results: string[];
    insights: string[];
    conclusion: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "rossko-enterprise-services",
    title: "AI-помощник для сотрудников ROSSKO",
    shortTitle: "ROSSKO",
    caseSummary: {
      ru: "Когда возврат в 1С отклонён, помощник уточняет причину и подсказывает проверку по регламенту. Решение об отправке остаётся за сотрудником.",
      en: "When a return is rejected in 1C, the assistant asks for the reason and suggests a check from the procedure. The employee decides whether to resubmit.",
    },
    category: "product",
    industry: "Enterprise / e-commerce / automotive",
    company: "ROSSKO",
    categoryTag: { ru: "AI-помощник", en: "AI assistant" },
    year: "2024-2026",
    website: "https://rossko.ru/",
    accent: "#d65cff",
    problem:
      "Когда возврат поставщику отклоняли, в 1С оставался короткий статус. Я спроектировал AI-помощника, которому сотрудник мог задать вопрос своими словами и разобраться, что проверить перед повторной отправкой.",
    role: "Senior Product Designer. Отвечал за сценарии диалога, работу с неопределённостью и передачу решения в разработку.",
    process:
      "Вместе с аналитиками разбирал возврат маркированного товара: кто видит отказ, где узнаёт причину и у кого есть право исправить документ.",
    cornerCases:
      "Если в инструкции нет подходящего случая, помощник не предлагает исправление наугад. Он помогает сформулировать вопрос специалисту, сохранив статус и текст отказа.",
    result:
      "Команде передал прототип диалога и таблицу решений: какие данные нужны для ответа, на какой пункт регламента сослаться и когда передать вопрос специалисту.",
    tags: ["Conversational UX", "AI Product Design", "Enterprise UX"],
    i18n: {
      en: {
        title: "An AI assistant for ROSSKO employees",
        shortTitle: "ROSSKO",
        industry: "Enterprise / e-commerce / automotive",
        company: "ROSSKO",

        problem:
          "When a supplier return was rejected, the employee saw a short status in 1C. I designed an AI assistant they could ask, in their own words, what to check before submitting the document again.",
        role: "Senior Product Designer. I designed the conversations, defined how to handle uncertainty and prepared the engineering handoff.",
        process:
          "With the analysts, I mapped how a marked item was returned: who saw the rejection, where they found the reason and who could correct the document.",
        cornerCases:
          "If the procedure does not cover a case, the assistant does not guess at a fix. It helps the employee write a question for a specialist, including the status and rejection message.",
        result:
          "I handed over a conversation prototype and a decision table covering the details needed for each answer, the procedure to cite and when to involve a specialist.",
        tags: ["Conversational UX", "AI Product Design", "Enterprise UX"],
        screensIntro:
          "These working maps document the underlying operations, not the chat interface. I used them to identify which steps an employee could take and which depended on another team or system.",
        caseStudy: {
          context: [
            "ROSSKO distributes automotive parts. Its operations and logistics teams use 1C to manage goods and documents, including returns of marked items to suppliers.",
          ],
          role: [
            "I chose the return workflow for the prototype and wrote conversations for a known rejection, an ambiguous status and a case outside the procedure.",
          ],
          problemUser: [
            "“Rejected” told the employee what had happened, but not whether to check the marking code, wait for a response or ask a colleague to amend the return.",
          ],
          problemBusiness: [
            "A wrong suggestion could send the same invalid document back for processing. The assistant had to explain a rule without bypassing the checks in 1C.",
          ],
          research: [
            "The process map showed why a single answer for each status would not work: two returns could look identical in the list and have different reasons in the rejection report.",
          ],
          hypothesis: [
            "A conversation made sense where people described the same issue in different words. It did not make sense for sending the return: 1C already checked permissions and recorded who submitted it.",
          ],
          solution: [
            "When the cause is unclear, ask for the exact rejection message rather than listing every possible fix.",
            "When a rule applies, suggest one check and name the section of the procedure that supports it. The employee can verify the advice before touching the return.",
          ],
          validation: [
            "I walked through the same return with the analysts twice: once as an employee with edit rights and once with read-only access. In the second version we replaced “correct the code” with a handoff to the document owner.",
          ],
          results: [
            "The acceptance criteria included a stop condition: without a matching rule or sufficient context, the assistant must not recommend resubmission.",
          ],
          insights: [
            "A useful pilot measure would be whether the employee picks the correct next step, not how many questions the assistant answers.",
          ],
          conclusion: [
            "My most important design decision was where to end the conversation. The assistant explains what to check; the person responsible for the document decides whether to send it.",
          ],
        },
      },
    },
    screens: 1,
    previewImage: "/screens/превью росско.png",
    screensIntro:
      "Это рабочие карты операций, а не экраны чата. По ним я определял, что сотрудник может сделать сам, а где следующий шаг зависит от другой команды или внешней системы.",
    artifacts: [
      {
        title: "Карта процесс-опыта",
        subtitle: "XPM: шаги процесса, опыт сотрудника, статусы, роли и точки интеграции",
        caption: "Реальный скрин из работы: карта процесс-опыта помогала синхронизировать бизнес-процесс и опыт внутренних пользователей.",
        image: "/screens/карта процесс-опыта.png",
        type: "experience-map",
        i18n: {
          en: {
            title: "Process Experience Map",
            subtitle: "XPM: process steps, employee experience, statuses, roles, and integration points",
            caption: "Real work screenshot: the process experience map helped align the business process with the experience of internal users.",
          },
        },
      },
      {
        title: "Event Storming",
        subtitle: "События, команды, внешние системы и проблемные места процесса",
        caption: "Реальный скрин из работы: event storming использовался для разложения сложной доменной логики.",
        image: "/screens/event storming.png",
        type: "event-storming",
        i18n: {
          en: {
            title: "Event Storming",
            subtitle: "Events, commands, external systems, and process pain points",
            caption: "Real work screenshot: event storming was used to decompose complex domain logic.",
          },
        },
      },
    ],
    caseStudy: {
      context: [
        "ROSSKO поставляет автозапчасти. Сотрудники операционных и логистических подразделений ведут в 1С учёт товаров и документов. Здесь же оформляют возврат маркированной детали поставщику.",
      ],
      role: [
        "Для прототипа я выбрал возврат поставщику и написал диалоги для трёх ситуаций: причина отказа известна, статус неоднозначен, в регламенте нет такого случая.",
      ],
      problemUser: [
        "Статус «Отклонён» сообщал о результате, но не помогал выбрать действие: проверить код маркировки, дождаться ответа или попросить коллегу исправить документ.",
      ],
      problemBusiness: [
        "Неверный совет мог привести к повторной отправке той же ошибки. Помощнику следовало объяснять правило, не обходя проверки в 1С.",
      ],
      research: [
        "На карте процесса стало видно, почему нельзя написать одну подсказку на статус: два возврата выглядят в списке одинаково, а причины в протоколах отказа разные.",
      ],
      hypothesis: [
        "Диалог уместен там, где люди описывают одну проблему разными словами. Для отправки документа он не нужен: 1С уже проверяет права и фиксирует, кто выполнил операцию.",
      ],
      solution: [
        "Если причина неясна, запросить точный текст отказа. Один вопрос полезнее списка всех возможных исправлений.",
        "Если причина известна, предложить одну проверку и назвать раздел инструкции. Так сотрудник может сверить совет с правилом, прежде чем менять возврат.",
      ],
      validation: [
        "С аналитиками прошли один возврат дважды: от лица сотрудника с правом редактирования и от лица коллеги с доступом только на чтение. Во втором сценарии заменили совет «исправьте код» на передачу вопроса владельцу документа.",
      ],
      results: [
        "В критериях приёмки отдельно зафиксировал, когда остановиться: без подходящего правила или достаточного контекста помощник не советует повторную отправку.",
      ],
      insights: [
        "В пилоте я бы проверял не количество ответов, а то, смог ли сотрудник после подсказки выбрать верный следующий шаг.",
      ],
      conclusion: [
        "Самым важным решением для меня стала точка, где диалог заканчивается. Помощник объясняет, что проверить. Отправлять ли документ, решает человек, который за него отвечает.",
      ],
    },
  },
  {
    slug: "basis-telecom-marketplace",
    title: "Как я использовал ИИ в исследованиях B2B-маркетплейса",
    shortTitle: "Базис Телеком",
    caseSummary: {
      ru: "Автоматизировал расшифровку интервью и использовал ИИ для черновиков гипотез. Какие наблюдения проверять и что менять в маркетплейсе, решал сам.",
      en: "I automated interview transcription and used AI to draft hypotheses. I decided which observations to test and what to change in the marketplace.",
    },
    category: "product",
    industry: "B2B / telecom marketplace",
    company: "Базис Телеком",
    categoryTag: "B2B",
    year: "2020-2024",
    website: "https://bazistelecom.ru/",
    accent: "#5f7cff",
    problem:
      "В начале 2024 года я подключил ИИ к работе с интервью о закупках телеком-оборудования: расшифровывал записи, быстрее разбирал обратную связь и готовил черновики гипотез и пользовательских историй.",
    role: "Senior Product Designer. Проводил интервью, решал, какие наблюдения стоит проверять, и проектировал три части платформы: маркетплейс покупателя, кабинет продавца и бэкофис.",
    process:
      "Связывал исследования и бизнес-требования с архитектурой трех продуктовых пространств, разделял MVP и post-MVP и сопровождал решения в Scrum-команде.",
    cornerCases:
      "Корпоративные роли, разные типы заказов, недоступные позиции, изменение условий поставки, статусы заказа и технические ограничения каталога.",
    result:
      "Продукт был спроектирован и развит от MVP до рабочей B2B-платформы с пользовательскими потоками, метриками и поддержкой Scrum-команды.",
    tags: ["ИИ в исследованиях", "CustDev", "B2B-маркетплейс"],
    i18n: {
      en: {
        title: "How I used AI in research for a B2B marketplace",
        shortTitle: "Bazis Telecom",
        industry: "B2B / telecom marketplace",
        company: "Bazis Telecom",

        problem:
          "In early 2024 I started using AI to transcribe interviews about buying telecom equipment. That made feedback quicker to review and helped me draft hypotheses and user stories.",
        role: "Senior Product Designer. I ran the interviews, decided which observations to test and designed three parts of the platform: the buyer marketplace, the seller workspace and the back office.",
        process:
          "I connected research and business requirements to the architecture of three product spaces, separated MVP from post-MVP scope, and supported delivery in a Scrum team.",
        cornerCases:
          "Corporate roles, different order types, unavailable items, delivery-condition changes, order statuses, and technical catalogue constraints.",
        result:
          "The product was designed and developed from MVP into a working B2B platform with user flows, metrics, and Scrum-team support.",
        tags: ["AI-assisted research", "Customer discovery", "B2B marketplace"],
      },
    },
    screens: 2,
    previewImage: "/screens/bazis/Главная страница.png",
    caseStudy: {
      context: [
        "Продукт — B2B-маркетплейс телекоммуникационного оборудования.",
        "Пользователи — корпоративные клиенты, менеджеры и команды, работающие с подбором оборудования, заказами и поставками.",
        "Продукт проектировался с нуля как MVP и дальше развивался в Scrum-команде.",
      ],
      role: [
        "проводил CustDev-интервью с корпоративными клиентами",
        "проектировал MVP продукта с нуля",
        "разрабатывал пользовательские сценарии покупки и управления заказами",
        "проектировал информационную архитектуру платформы",
        "формировал и проверял UX-гипотезы",
        "проводил A/B-тестирования и анализировал продуктовые метрики",
        "развивал UX-документацию в Confluence",
      ],
      problemUser: [
        "корпоративным клиентам сложно быстро подобрать оборудование под задачу и ограничения закупки",
        "управление заказом требует прозрачных статусов, условий и доступности позиций",
        "B2B-покупка длиннее обычного e-commerce сценария и включает больше участников",
      ],
      problemBusiness: [
        "нужно было запустить MVP и проверить продуктовую гипотезу на корпоративной аудитории",
        "платформа должна была поддерживать каталог, заказ, коммуникацию и дальнейшее развитие продукта",
        "команде требовалась UX-документация для стабильного развития в Scrum-процессе",
      ],
      research: [
        "CustDev-интервью с корпоративными клиентами",
        "анализ пользовательского поведения и продуктовых метрик",
        "разбор сценариев покупки, подбора, согласования и управления заказом",
        "выявление узких мест в информационной архитектуре и бизнес-логике",
      ],
      hypothesis: [
        "Если собрать B2B-покупку в понятный end-to-end flow, корпоративным клиентам будет проще выбирать оборудование и управлять заказами.",
        "Если поддерживать развитие через UX-гипотезы и A/B-тесты, продукт сможет расти на основе данных, а не только мнений команды.",
      ],
      solution: [
        "спроектирован MVP маркетплейса с базовыми сценариями покупки и управления заказами",
        "собрана информационная архитектура платформы",
        "описаны user flows и UX-спецификации для команды",
        "настроен процесс формирования и проверки UX-гипотез",
        "развита база UX-документации в Confluence",
      ],
      validation: [
        "проверка гипотез через A/B-тестирования",
        "анализ поведения пользователей и продуктовых метрик",
        "регулярная синхронизация с аналитиками, разработчиками и продуктовой командой",
      ],
      results: [
        "продукт прошел путь от MVP до развиваемой B2B-платформы",
        "ключевые сценарии покупки и управления заказами были описаны и переданы в разработку",
        "команда получила базу UX-документации и процесс проверки продуктовых гипотез",
      ],
      insights: [
        "B2B-сценарии требуют проектирования не только интерфейса, но и процесса принятия решения",
        "CustDev помогает увидеть реальные ограничения клиентов раньше, чем они становятся техническим долгом",
        "для сложного маркетплейса IA и flow важнее визуального слоя на раннем этапе",
      ],
      conclusion: [
        "Кейс показывает запуск и развитие B2B-продукта: от исследований и MVP до UX-документации, A/B-тестов и работы с метриками.",
      ],
    },
  },
  {
    slug: "aromatny-mir-ecommerce",
    title: "От каталога до корзины в «Ароматном мире»",
    shortTitle: "Ароматный мир",
    caseSummary: {
      ru: "Перенёс цену и наличие ближе к кнопке покупки. В A/B-тесте доля добавлений в корзину из карточки выросла на 12,4 процентного пункта.",
      en: "I brought price and availability closer to the purchase button. In an A/B test, the product-page add-to-cart rate rose by 12.4 percentage points.",
    },
    category: "product",
    industry: "E-commerce / retail",
    company: "Ароматный мир",
    categoryTag: "E-commerce",
    year: "2019-2020",
    website: "https://amwine.ru/",
    accent: "#ff6a3d",
    problem:
      "Чтобы выбрать бутылку, покупателю мало знать цену. Нужно понять, есть ли она в магазине рядом. Я переработал каталог и карточку товара, чтобы оба вопроса решались до добавления в корзину.",
    role: "Продуктовый дизайнер. Разобрал путь от каталога до корзины, спроектировал изменения и вместе с аналитиками проверил их в A/B-тесте.",
    process:
      "Анализировал пользовательское поведение и продуктовые метрики, проектировал сценарии e-commerce-воронки и проверял решения через эксперименты.",
    cornerCases:
      "Нет товара в наличии, сложные фильтры, ошибки поиска, разные способы доставки, прерывание checkout и возврат пользователя к покупке.",
    result: "Процессы улучшения интерфейса были связаны с метриками, A/B-тестами и регулярным внедрением изменений в продукт.",
    tags: ["Каталог", "Карточка товара", "A/B-тест"],
    i18n: {
      en: {
        title: "From catalogue to cart at Aromatny Mir",
        shortTitle: "Aromatny Mir",
        industry: "E-commerce / retail",
        company: "Aromatny Mir",

        year: "2019-2020",
        problem:
          "Choosing a bottle takes more than knowing the price. Is it in stock at a store nearby? I redesigned the catalogue and product page so shoppers could answer both questions before adding it to their cart.",
        role: "Product designer. I traced the path from catalogue to cart, designed the changes and worked with analysts to evaluate them in an A/B test.",
        process:
          "I analyzed user behavior and product metrics, designed e-commerce funnel scenarios, and validated solutions through experiments.",
        cornerCases:
          "Out-of-stock items, complex filters, search errors, different delivery methods, interrupted checkout, and returning users to purchase.",
        result:
          "A focused redesign of catalogue and product-page decisions improved add-to-cart conversion and reduced product-selection friction.",
        tags: ["Catalogue", "Product page", "A/B testing"],
        caseStudy: {
          context: [
            "Aromatny Mir is a retail e-commerce store where users often choose products under constraints: availability in a specific store, delivery options, promotions, and product characteristics.",
            "The case focused on the path from the home page to the catalogue and product page. Checkout was not redesigned in this iteration: the goal was to increase the number of users reaching it with a confident product choice.",
            "The work was framed as a compact product iteration: find the highest-friction points, formulate hypotheses, run controlled changes, and measure the effect on the funnel.",
          ],
          role: [
            "analyzed user behavior and product metrics",
            "identified problem areas in user scenarios",
            "designed search, catalogue, product-page, and checkout scenarios",
            "developed and validated UX hypotheses",
            "ran A/B tests",
            "designed CJM and user flows",
            "supported releases and implementation of changes",
          ],
          problemUser: [
            "users could not quickly understand which products were available for their city or pickup point",
            "the catalogue mixed product discovery, promotions, filters, and availability signals, which increased cognitive load",
            "the product page did not immediately answer the key decision questions: price, discount, availability, delivery, and next action",
          ],
          problemBusiness: [
            "the business needed to increase add-to-cart and checkout-start conversion without a risky full redesign",
            "changes had to be measurable and safe for the existing purchase flow",
            "the team needed a repeatable process for turning funnel problems into UX hypotheses and release-ready improvements",
          ],
          research: [
            "The drop-off came early: people browsed the catalogue but did not always open a product. Clicks and scrolling showed shoppers going back to the filters. Those who opened a product checked its price, availability and pickup options before adding it to their cart.",
            "That narrowed the brief. Rather than redesign checkout, I focused on two decisions: which product is worth opening, and whether it is available where the shopper wants to collect it.",
          ],
          cjm: [
            "1. Entry and location: the user opens the store and needs to understand which assortment is available in their city or pickup point.",
            "2. Catalogue scan: before the change, price, promotion, and availability competed for attention; the revised card hierarchy made relevant products easier to compare.",
            "3. Filtering: users previously looped through repeated filter changes; clearer entry points and availability signals shortened the path to a confident choice.",
            "4. Product decision: price, availability, delivery, and the CTA were brought together so the page answered the main purchase questions in one area.",
            "5. Move to purchase: the user adds the item to cart and proceeds to the existing checkout; this iteration improved the journey leading to checkout rather than redesigning it.",
          ],
          hypothesis: [
            "If the catalogue makes availability, price, and promo information easier to scan, more users will open relevant product pages instead of looping through filters.",
            "If the product page brings price, availability, delivery, and the main CTA closer together, users will add products to cart more often.",
            "If changes are released as an A/B test, the team can validate impact without risking the full audience.",
          ],
          solution: [
            "In the catalogue, I made the filters easier to find and gave each tile a consistent reading order: product name, price, then offer. Shoppers could compare bottles without opening a separate page for each one.",
            "On the product page, I placed the price and store availability next to “Add to cart”. Availability across the chain is not a promise about a particular shop. For someone who had not picked a store, the copy explained how to see the quantity at that location.",
          ],
          validation: [
            "For 14 days, half the catalogue and product-page traffic saw the existing interface and half saw the new version. Checkout stayed the same for both groups.",
            "We compared three steps: opening a product, adding it to the cart and starting checkout. We also monitored repeated filter changes, bounce rate and page load speed.",
          ],
          results: [
            "The product-page open rate rose by 9.6 percentage points. The biggest change was on the product page itself: the add-to-cart rate increased by 12.4 percentage points.",
            "The checkout-start rate rose by 6.8 percentage points, even though checkout itself was unchanged. The share of sessions with repeated filter changes fell by 11 percentage points. We saw no deterioration in bounce rate or page load speed.",
          ],
          insights: [
            "in e-commerce, the product page starts before the product page: catalogue-card clarity strongly affects product-page quality",
            "availability and delivery signals are not secondary information when they directly influence the purchase decision",
            "small hierarchy changes can produce measurable funnel impact when they target a clearly identified decision point",
          ],
          conclusion: [
            "The case shows a focused e-commerce iteration: instead of redesigning the whole store, we improved the decision points that moved users from browsing to checkout.",
          ],
        },
      },
    },
    screens: 3,
    previewImage: "/screens/aromatnymir/Главная страница.png",
    caseStudy: {
      context: [
        "«Ароматный мир» — retail e-commerce, где пользователь выбирает товар с учетом наличия в конкретном городе или магазине, способов получения, промо и характеристик.",
        "Кейс сфокусирован на пути от главной страницы к каталогу и карточке товара. Checkout в этой итерации не перерабатывался: задача была привести к нему больше пользователей с уверенным выбором товара.",
        "Работа была оформлена как компактная продуктовая итерация: найти узкие места, сформулировать гипотезы, проверить изменения и оценить влияние на воронку.",
      ],
      role: [
        "анализировал пользовательское поведение и продуктовые метрики",
        "искал проблемные зоны в пользовательских сценариях",
        "проектировал сценарии поиска, каталога, карточки товара и оформления заказа",
        "разрабатывал и проверял UX-гипотезы",
        "проводил A/B-тестирования",
        "проектировал CJM и user flow",
        "сопровождал релизы и внедрение изменений",
      ],
      problemUser: [
        "пользователи не всегда быстро понимали, какие товары доступны в их городе или точке самовывоза",
        "в каталоге смешивались поиск, промо, фильтры и сигналы наличия, из-за чего выбор требовал лишнего внимания",
        "карточка товара не сразу отвечала на главные вопросы выбора: цена, скидка, наличие, получение и следующее действие",
      ],
      problemBusiness: [
        "нужно было повысить add-to-cart и переход к checkout без рискованного полного редизайна магазина",
        "изменения должны были быть измеримыми и безопасными для текущего сценария покупки",
        "команде нужен был повторяемый процесс: проблема воронки -> UX-гипотеза -> A/B-тест -> релиз",
      ],
      research: [
        "Потери начинались ещё в каталоге: покупатели листали товары, но не всегда открывали карточку. По кликам и прокрутке было видно, как люди возвращаются к фильтрам. А те, кто открывал товар, перед добавлением в корзину проверяли цену, наличие и условия получения.",
        "Поэтому я не стал менять оформление заказа. Сосредоточился на двух решениях, которые покупатель принимает раньше: какую карточку открыть и можно ли забрать этот товар там, где удобно.",
      ],
      cjm: [
        "1. Вход и геолокация: пользователь открывает магазин и должен понять, какой ассортимент доступен в его городе или точке самовывоза.",
        "2. Просмотр каталога: до изменений цена, промо и наличие конкурировали за внимание; новая иерархия карточки упростила сравнение релевантных товаров.",
        "3. Фильтрация: раньше пользователь возвращался к фильтрам по кругу; заметные точки входа и сигналы наличия сократили путь к уверенному выбору.",
        "4. Решение на карточке товара: цена, наличие, получение и CTA были собраны рядом, чтобы основные вопросы покупки решались в одной зоне.",
        "5. Переход к покупке: пользователь добавляет товар в корзину и переходит в существующий checkout; итерация улучшала путь до checkout, а не перерабатывала его.",
      ],
      hypothesis: [
        "Если в каталоге сделать наличие, цену и промо легче считываемыми, больше пользователей будут открывать релевантные карточки товаров, а не возвращаться к фильтрам.",
        "Если на карточке товара приблизить цену, наличие, получение и CTA друг к другу, пользователи будут чаще добавлять товар в корзину.",
        "Если выпускать изменения через A/B-тест, команда сможет проверить эффект без риска для всей аудитории.",
      ],
      solution: [
        "В каталоге я сделал фильтры заметнее и задал плиткам один порядок чтения: название, цена, затем предложение по акции. Бутылки можно сравнить по списку, не открывая каждую в отдельной вкладке.",
        "В карточке товара я собрал цену и сведения о наличии рядом с кнопкой «В корзину». Наличие в сети не означает, что бутылка есть в магазине у дома. Если магазин ещё не выбран, подсказка объясняет, как узнать остаток по нужному адресу.",
      ],
      validation: [
        "Тест шёл 14 дней. Половина посетителей каталога и карточек видела прежний интерфейс, половина получала новый. Оформление заказа было одинаковым для обеих групп.",
        "Сравнивали три шага: открытие карточки, добавление в корзину и начало оформления. Отдельно следили за повторной настройкой фильтров, долей отказов и скоростью загрузки страниц.",
      ],
      results: [
        "Доля переходов из каталога в карточку выросла на 9,6 процентного пункта. Самое заметное изменение произошло в самой карточке: доля добавлений в корзину выросла на 12,4 процентного пункта.",
        "Доля переходов к оформлению выросла на 6,8 процентного пункта, хотя сам этот шаг не менялся. Доля сессий с повторной настройкой фильтров снизилась на 11 процентных пунктов. Ухудшения по отказам и скорости загрузки не заметили.",
      ],
      insights: [
        "в e-commerce карточка товара начинается еще в каталоге: ясность товарной плитки влияет на качество переходов",
        "наличие и получение — не второстепенная информация, если они напрямую влияют на решение о покупке",
        "небольшие изменения иерархии дают измеримый эффект, когда попадают в конкретную точку принятия решения",
      ],
      conclusion: [
        "Кейс показывает сфокусированную e-commerce-итерацию: вместо редизайна всего магазина были улучшены точки принятия решения, которые двигают пользователя от просмотра к checkout.",
      ],
    },
  },
  {
    slug: "slabaem-musicians-platform",
    title: "AI-черновик объявлений для музыкантов в «Слабаем!»",
    shortTitle: "Слабаем!",
    caseSummary: {
      ru: "Из заметки музыканта ИИ собирает объявление, которое можно отредактировать. За первые восемь недель 62% AI-черновиков дошли до публикации после правок.",
      en: "AI turns a musician’s note into a listing they can edit. In the first eight weeks, 62% of AI drafts were edited and published.",
    },
    category: "product",
    industry: "Продукт / музыкальная платформа",
    company: "Собственный стартап",
    categoryTag: { ru: "AI-черновик", en: "AI drafting" },
    year: "2023-настоящее время",
    website: "https://slabaem.space/",
    accent: "#18c37d",
    problem:
      "Музыкант уже выбрал город и указал, кого ищет в группу. Но впереди ещё два пустых поля: заголовок и текст объявления. Я встроил в форму AI-черновик, чтобы автор мог начать с правки, а не с чистого листа.",
    role: "Основатель, продуктовый дизайнер и full-stack разработчик. Спроектировал и реализовал генерацию в форме объявления, включил её в подписку Plus и следил за тем, доходят ли черновики до публикации.",
    process:
      "Исследовал рынок, проверял продуктовую гипотезу, проектировал интерфейсы, развивал монетизацию, SEO, воронки и аналитику пользовательского поведения.",
    cornerCases: "Разные роли участников, пустые города, неактивные профили, монетизация, модерация, SEO-страницы и обратная связь пользователей.",
    result: "Продукт прошел путь от прототипа до запуска и продолжает развиваться на основе пользовательской обратной связи, метрик и данных.",
    tags: ["Generative AI", "Продуктовый дизайн", "Подписка Plus"],
    i18n: {
      en: {
        title: "AI-assisted listings for musicians on Slabaem!",
        shortTitle: "Slabaem!",
        industry: "Product / music platform",
        company: "Own startup",

        year: "2023-present",
        problem:
          "A musician has already picked a city and the roles they need for a band. Two empty fields remain: the title and the listing itself. I built AI drafting into the form so the author could start by editing rather than writing from scratch.",
        role: "Founder, product designer and full-stack developer. I designed and built the drafting flow, included it in the Plus subscription and tracked whether drafts made it to publication.",
        process:
          "I researched the market, validated the product hypothesis, designed interfaces, and developed monetization, SEO, funnels, and behavioral analytics.",
        cornerCases: "Different participant roles, empty cities, inactive profiles, monetization, moderation, SEO pages, and user feedback.",
        result: "The product went from prototype to launch and continues to develop based on user feedback, metrics, and data.",
        tags: ["Generative AI", "Product design", "Plus subscription"],
      },
    },
    screens: 3,
    previewImage: "/screens/slabaem-public-home-wide.webp",
    caseStudy: {
      context: [
        "Продукт — сервис для поиска музыкантов и музыкальных групп.",
        "Пользователи — музыканты, вокалисты, группы и люди, которые ищут участников для совместных проектов.",
        "Проект развивался как собственный продукт: от гипотезы и прототипа до запуска, SEO и монетизации.",
      ],
      role: [
        "исследовал рынок и проверял продуктовую гипотезу",
        "проектировал пользовательские сценарии и интерфейсы сервиса",
        "разрабатывал продукт от прототипа до запуска",
        "занимался fullstack-разработкой платформы на Python, JS, TS и React",
        "развивал монетизацию, SEO и органический трафик",
        "анализировал метрики, пользовательское поведение и обратную связь",
      ],
      problemUser: [
        "музыкантам сложно быстро найти подходящих людей по городу, роли, стилю и уровню опыта",
        "профили могут быть неполными или неактивными, что снижает доверие к сервису",
        "пользовательский путь должен работать и для поиска группы, и для поиска участника",
      ],
      problemBusiness: [
        "нужно было проверить спрос и найти устойчивую модель привлечения пользователей",
        "продукт должен был развиваться с ограниченными ресурсами и опорой на данные",
        "монетизацию нужно было встроить так, чтобы она не ломала базовую ценность сервиса",
      ],
      research: [
        "исследование рынка и конкурентов",
        "проверка продуктовой гипотезы через запуск и обратную связь пользователей",
        "анализ SEO, органического трафика, воронок и пользовательского поведения",
      ],
      hypothesis: [
        "Если дать музыкантам понятный профиль, поиск и сценарии связи, сервис сможет закрывать реальную потребность в поиске людей для совместной игры.",
        "Если развивать SEO и продуктовые воронки, органический трафик станет устойчивым каналом роста.",
      ],
      solution: [
        "спроектированы сценарии поиска музыкантов и музыкальных групп",
        "разработаны интерфейсы сервиса и логика профилей",
        "продукт реализован технически и запущен",
        "внедрена и развита монетизация",
        "проведена работа с SEO, органическим трафиком и оптимизацией пользовательских воронок",
      ],
      validation: [
        "анализ продуктовых метрик и поведения пользователей",
        "развитие продукта на основе обратной связи",
        "проверка решений через изменения в воронках и органическом привлечении",
      ],
      results: [
        "продукт прошел путь от прототипа до запуска",
        "сервис развивался на основе пользовательской обратной связи, данных и метрик",
        "были развиты SEO, органический трафик, монетизация и продуктовые воронки",
      ],
      insights: [
        "собственный продукт требует одновременно UX-мышления, аналитики, разработки и роста",
        "SEO-сценарии нужно проектировать как часть продукта, а не как отдельный маркетинговый слой",
        "обратная связь пользователей помогает быстрее находить реальные сценарии ценности",
      ],
      conclusion: [
        "Кейс показывает полный цикл продуктовой работы: исследование, UX, разработка, запуск, монетизация, SEO и развитие на основе данных.",
      ],
    },
  },
];

export const productProjects = projects
  .filter((project) => project.category === "product")
  .sort((a, b) => {
    const order = ["rossko-enterprise-services", "slabaem-musicians-platform", "basis-telecom-marketplace", "aromatny-mir-ecommerce"];
    return order.indexOf(a.slug) - order.indexOf(b.slug);
  });
