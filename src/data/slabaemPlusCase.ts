export const slabaemStudy = {
  ru: {
    example: "Из заметки музыканта в объявление",
    fields: "Санкт-Петербург · Собираю группу · Барабаны и вокал",
    noteLabel: "Заметка автора", note: "репа раз в неделю, есть демка. лучше на севере города",
    draftLabel: "Пример AI-черновика", title: "Ищу барабанщика и вокалиста в Петербурге",
    body: "Собираю группу. Хочу репетировать раз в неделю, удобнее на севере города. Есть демка, могу скинуть. Если тебе подходит, напиши!",
    open: "Посмотреть форму генерации", materials: "Экраны сервиса и подписки Plus", close: "Закрыть",
    chapters: [
      { title: "Почему черновик, а не чат", paragraphs: [
        "В «Слабаем!» музыканты публикуют объявления, чтобы найти группу или пополнить состав. В форме уже есть город, категория, инструменты и жанры. Просить человека повторять всё это в запросе к ИИ не имело смысла.",
        "Я оставил одно поле «Что важно упомянуть». Туда можно вписать то, чего нет в списках: в каком районе проходят репетиции, есть ли демо, как часто хочется играть. Из выбранных полей и этой заметки ИИ предлагает заголовок и описание.",
      ] },
      { title: "Последнее слово за музыкантом", paragraphs: [
        "Черновик появляется в той же форме, где автор написал бы объявление сам. Можно поправить тон, убрать лишнее и проверить, не превратил ли ИИ пожелание в обязательное условие. Например, «удобнее на севере» и «репетируем только на севере» привлекут разных людей.",
        "На одной открытой форме доступны три генерации. Следующая заменяет предыдущий вариант. Кнопка генерации не публикует объявление: автор сам решает, какой текст попадёт в ленту.",
      ] },
      { title: "За что платят в Plus", paragraphs: [
        "Музыкант без подписки может написать объявление сам, опубликовать его и получить отклики. В Plus я предложил помощь с текстом и инструменты для тех, кто ведёт несколько поисков: больше объявлений, до десяти фото в каждом и ежедневную подборку по сохранённым запросам.",
        "Платный черновик не поднимает объявление в выдаче и не обещает больше откликов. Ценность для автора в другом: у него уже есть текст, с которым можно работать.",
      ] },
      { title: "Что показали первые восемь недель", paragraphs: [
        "В 29% новых объявлений авторов с Plus использовался AI-черновик. Из самих AI-черновиков 62% дошли до публикации после редактирования. Для меня второй показатель важнее числа нажатий «Сгенерить»: человек не просто попробовал функцию, а воспользовался текстом.",
        "За первые два месяца подписка Plus принесла 15 828 ₽ за 49 оплат. Это результат всего тарифа, а не отдельная выручка от ИИ. Выборка пока мала: по ней нельзя сказать, что черновик увеличил число публикаций или помог найти музыканта быстрее.",
      ] },
    ],
  },
  en: {
    example: "From a musician’s note to a listing",
    fields: "St Petersburg · Starting a band · Drums and vocals",
    noteLabel: "Author’s note", note: "practice once a week, got a demo. north side would be easier",
    draftLabel: "Example AI draft", title: "Looking for a drummer and a singer in St Petersburg",
    body: "I’m putting a band together. I’d like to rehearse once a week, ideally on the north side. I’ve got a demo I can send over. Drop me a line if that works for you!",
    open: "View the drafting form", materials: "Product screens and Plus subscription", close: "Close",
    chapters: [
      { title: "Why a draft rather than a chat?", paragraphs: [
        "Musicians use Slabaem! to join a band or find someone for their lineup. By the time they start writing, the form already knows the city, category, instruments and genres. Making them repeat those details in a prompt would add work.",
        "I left one field for details worth mentioning: where rehearsals happen, whether there is a demo, how often the band wants to play. The AI uses the selected fields and that note to suggest a title and description.",
      ] },
      { title: "The musician has the final say", paragraphs: [
        "The draft appears in the same form the author would use to write a listing by hand. They can adjust the tone, cut a line or check that the AI did not turn a preference into a requirement. ‘The north side would be easier’ invites different replies from ‘we only rehearse on the north side’.",
        "An open form allows up to three generations. Generating again replaces the previous suggestion. It does not post anything: the author decides what goes into the feed.",
      ] },
      { title: "What Plus pays for", paragraphs: [
        "Free members can write a listing themselves, publish it and hear back from other musicians. Plus adds writing assistance and tools for people running several searches: more listings, up to ten photos per listing and daily updates on saved searches.",
        "Using a paid draft does not boost a listing in the feed or promise more replies. What the author gets is a starting point they can edit.",
      ] },
      { title: "The first eight weeks", paragraphs: [
        "Authors used AI drafting in 29% of new Plus listings. Of the AI drafts themselves, 62% were edited and published. The second figure tells me more than a count of clicks on Generate: someone actually used the text.",
        "In its first two months, Plus brought in ₽15,828 across 49 payments. That is revenue for the whole subscription, not revenue attributable to AI. The sample was small: it does not establish that drafting increased posting or helped musicians find a bandmate faster.",
      ] },
    ],
  },
};

export const draftForm = { file: "результат AI помогает быстрее получить заголовок и описание для редактирования.png", ru: "Форма объявления с AI-черновиком", en: "Listing form with AI drafting" };

const screen = (file: string, ru: string, en: string) => ({ file, ru, en });

export const slabaemMaterials = [
  { ru: "Объявление: от формы до ленты", en: "From the listing form to the feed", screens: [
    draftForm,
    screen("Скрин 1 главная страница или общий экран «Слабаем!»..png", "Главная страница", "Home page"),
    screen("Скрин 2 лентакаталог объявлений..png", "Лента объявлений", "Listing feed"),
    screen("Скрин 3 экран карточки объявления..png", "Опубликованное объявление", "Published listing"),
    screen("Скрин 6 форма создания объявления у Free с лимитом фото 3..png", "Форма бесплатной публикации", "Free listing form"),
  ] },
  { ru: "Подписка и оплата", en: "Plans and payments", screens: [
    screen("cjm-free-to-plus.jpg", "Карта перехода с Free на Plus", "Free-to-Plus journey map"),
    screen("Скрин 4 экран тарифов.png", "Тарифы", "Plans"),
    screen("Скрин 5 экран, где виден Plus-логотип или Plus-состояние пользователя..png", "Статус Plus", "Plus status"),
    screen("Скрин 9 экран подписки с формулировкой преимуществ без обещаний топа.png", "Условия подписки", "Subscription terms"),
    screen("Скрин 10 пример спокойного upsell-сообщения в интерфейсе..png", "Предложение подписки", "Subscription offer"),
    screen("Скрин 11 обзор преимуществ Plus для активных пользователей сервиса.png", "Возможности Plus", "Plus features"),
    screen("Скрин 12 сравнение Free и Plus.png", "Сравнение Free и Plus", "Free and Plus compared"),
    screen("Скрин 13 активная Plus-подписка в интерфейсе как подтверждение оплаченного состояния.png", "Активная подписка", "Active subscription"),
    screen("Скрин 37 платежная воронка помогает найти потери между стартом оплаты и успешной покупкой.png", "Платёжная воронка", "Payment funnel"),
  ] },
  { ru: "Публикация и редактирование", en: "Publishing and editing", screens: [
    screen("Скрин 7 экран с ограничением по количеству опубликованных объявлений..png", "Лимит бесплатных публикаций", "Free publication limit"),
    screen("Скрин 14 список объявлений во Free-версии, где пользователь приближается к лимиту.png", "Объявления автора во Free", "Author’s free listings"),
    screen("Скрин 15 ограничение на публикации объясняет причину блокировки следующего объявления.png", "Достигнут лимит объявлений", "Listing limit reached"),
    screen("Скрин 16 Plus снимает лимит и позволяет вести несколько поисков параллельно.png", "Параллельные поиски", "Parallel searches"),
    screen("upsell при редактировании объясняет, что Plus снимает ограничение 3 днями.png", "Редактирование после трёх дней", "Editing after three days"),
    screen("upsell появляется при лимите объявлений и связывает Plus с конкретной задачей.png", "Предложение Plus при публикации", "Plus offer while publishing"),
    screen("Скрин 17 счетчик фото во Free-версии заранее показывает доступный лимит.png", "Счётчик фото во Free", "Free photo counter"),
    screen("Скрин 18 увеличенный лимит Plus помогает подробнее показать проект или инструмент.png", "Фото в Plus", "Plus photo allowance"),
    screen("Скрин 19 объявление с большим количеством фото повышает доверие к автору.png", "Галерея объявления", "Listing photo gallery"),
  ] },
  { ru: "Лента и сохранённые поиски", en: "Feed and saved searches", screens: [
    screen("Скрин 20 Free-интерфейс с рекламным блоком показывает источник визуального шума.png", "Реклама в ленте Free", "Ads in the free feed"),
    screen("Скрин 21 Plus-версия убирает рекламу и делает частое использование спокойнее.png", "Лента Plus без рекламы", "Ad-free Plus feed"),
    screen("Скрин 22 собственный закреп остается видимым, чтобы пользователь контролировал продвижение.png", "Закреп автора", "Author’s pinned listing"),
    screen("Скрин 8 экран сохраненных поисковрадаров у Free..png", "Сохранённый поиск", "Saved search"),
    screen("Скрин 23 Free-лимит на сохраненные поиски показывает базовые возможности радаров.png", "Радар во Free", "Free search radar"),
    screen("Скрин 24 Plus расширяет количество радаров для нескольких параллельных запросов.png", "Радары в Plus", "Plus search radars"),
    screen("Скрин 25 digest-уведомление возвращает пользователя без необходимости вручную проверять сайт.png", "Подборка по поиску", "Saved search digest"),
  ] },
];
