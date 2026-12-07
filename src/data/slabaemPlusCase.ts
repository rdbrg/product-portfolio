export const slabaemStudy = {
  ru: {
    example: "Из заметки музыканта в объявление",
    fields: "Санкт-Петербург · Собираю группу · Барабаны и вокал",
    noteLabel: "Заметка автора", note: "репа раз в неделю, есть демка. лучше на севере города",
    draftLabel: "Что предложил ИИ", title: "Собираю новую группу в Санкт-Петербурге",
    body: "Ищу музыкантов для создания новой группы. Нужны барабанщик и вокалист. Основная идея – совместные репетиции раз в неделю. У нас есть демо-запись для ознакомления. Будет здорово, если вы находитесь на севере Санкт-Петербурга, так как это облегчит встречи. Если вам интересно, пишите, обсудим детали.",
    open: "Открыть черновик в форме", materials: "Экраны сервиса и подписки Plus", close: "Закрыть",
    chapters: [
      { title: "Почему черновик, а не чат", paragraphs: [
        "В «Слабаем!» музыканты публикуют объявления, чтобы найти группу или пополнить состав. В форме уже есть город, категория, инструменты и жанры. Просить человека повторять всё это в запросе к ИИ не имело смысла.",
        "Я оставил одно поле «Что важно упомянуть». Туда можно вписать то, чего нет в списках: в каком районе проходят репетиции, есть ли демо, как часто хочется играть. Из выбранных полей и этой заметки ИИ предлагает заголовок и описание.",
      ] },
      { title: "Последнее слово за музыкантом", paragraphs: [
        "Черновик появляется в той же форме, где автор написал бы объявление сам. Можно поправить тон, убрать лишнее и проверить, не превратил ли ИИ пожелание в обязательное условие. Например, «удобнее на севере» и «репетируем только на севере» привлекут разных людей.",
        "В одной форме можно запросить три варианта. Новый текст сначала появляется в предпросмотре, а не поверх авторского. «Применить» переносит его в поля объявления, «Оставить мой текст» закрывает вариант без изменений. Публикация остаётся отдельным шагом.",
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
    draftLabel: "What the AI suggested", title: "Starting a new band in St Petersburg",
    body: "I’m looking for musicians to start a new band. We need a drummer and a singer. The idea is to rehearse together once a week. We have a demo you can listen to. It would be great if you live in the north of St Petersburg, as that would make it easier to meet up. If you’re interested, send me a message and we can talk about the details.",
    open: "See the preview in the listing form", materials: "Product screens and Plus subscription", close: "Close",
    chapters: [
      { title: "Why a draft rather than a chat?", paragraphs: [
        "Musicians use Slabaem! to join a band or find someone for their lineup. By the time they start writing, the form already knows the city, category, instruments and genres. Making them repeat those details in a prompt would add work.",
        "I left one field for details worth mentioning: where rehearsals happen, whether there is a demo, how often the band wants to play. The AI uses the selected fields and that note to suggest a title and description.",
      ] },
      { title: "The musician has the final say", paragraphs: [
        "The draft appears in the same form the author would use to write a listing by hand. They can adjust the tone, cut a line or check that the AI did not turn a preference into a requirement. ‘The north side would be easier’ invites different replies from ‘we only rehearse on the north side’.",
        "The author can request three versions per form. A new version appears in a preview without overwriting the original. Apply copies the suggestion into the listing fields; Keep my text dismisses it without changes. Publishing is a separate step.",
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

const screen = (file: string, ru: string, en: string) => ({ file, ru, en });
export const draftForm = screen("slabaem-ai-preview.webp", "Предпросмотр: применить или оставить свой текст", "Preview: apply the suggestion or keep your text");

export const slabaemMaterials = [
  { ru: "От заметки до объявления", en: "From a note to a listing", screens: [
    screen("slabaem-ai-context.webp", "Город, категория и состав группы", "City, category and open roles"),
    screen("slabaem-ai-note.webp", "Что важно упомянуть: заметка музыканта", "Details to include: the musician’s note"),
    draftForm,
    screen("slabaem-ai-applied.webp", "Заголовок и текст после применения", "Editable title and body after applying"),
  ] },
  { ru: "Поиск музыкантов и объявления", en: "Finding musicians and managing listings", screens: [
    screen("slabaem-public-home-wide.webp", "Главная: найти музыкантов или разместить объявление", "Home: find musicians or post a listing"),
    screen("slabaem-public-home-cover.webp", "Поиск на узком экране", "Search on a narrower screen"),
    screen("slabaem-flow-public-listing.webp", "Опубликованное объявление: поиск басиста", "Published listing: looking for a bassist"),
    screen("slabaem-flow-my-publications.webp", "Мои объявления: активный, приостановленный и завершённый поиск", "My listings: active, paused and completed searches"),
    screen("slabaem-flow-paused-listing-mobile.webp", "Поиск на паузе: вид с телефона", "Paused listing on mobile"),
  ] },
  { ru: "Сохранённые поиски", en: "Saved searches", screens: [
    screen("slabaem-flow-first-radar.webp", "Как настроить первый радар", "Setting up the first search radar"),
    screen("slabaem-flow-saved-radars.webp", "Мои радары: частота уведомлений и пауза", "My radars: notification frequency and pause"),
  ] },
  { ru: "От бесплатной формы к Plus", en: "From the free form to Plus", screens: [
    screen("slabaem-ai-free.webp", "Предложение Plus в бесплатной форме", "Plus offer in the free listing form"),
    screen("slabaem-public-plus-plans.webp", "Выбор срока подписки", "Choosing a subscription term"),
    screen("slabaem-public-free-plus-comparison.webp", "Сравнение Free и Plus", "Free and Plus compared"),
    screen("slabaem-public-plus-faq.webp", "Окончание подписки и условия продвижения", "Expiry and promotion terms"),
    screen("cjm-free-to-plus.jpg", "Карта перехода с Free на Plus", "Free-to-Plus journey map"),
  ] },
];
