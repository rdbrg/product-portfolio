import type { PersonalProject } from "@/data/personalProjects";
import type { Language } from "@/lib/language";

export type PersonalCaseStudy = Record<Language, {
  intro: string;
  problem: string;
  role: string;
  decisions: { title: string; text: string }[];
  scenario: string;
  result: string;
  limit: string;
}>;

export const personalCaseStudies = {
  "chatbot-memory": {
    ru: {
      intro: "Собеседник возвращается в чат через неделю и пишет: «Помнишь, какой у меня фотоаппарат?» Я собрал бота, который в такой момент ищет ответ в прошлой беседе, а не начинает знакомство заново.",
      problem: "Последних сообщений хватает, пока разговор идёт на одну тему. Через неделю названия камеры в них уже нет. Хранить всю переписку тоже недостаточно: если человек успел переехать, в истории останутся сразу два города. Сослаться на старый город как на нынешний хуже, чем переспросить.",
      role: "Я спроектировал и реализовал память диалога. Задача была не в том, чтобы бот запоминал как можно больше. Важнее, чтобы для ответа он находил слова именно этого собеседника, отличал актуальную деталь от устаревшей и не обещал действий, которые сам не выполнит.",
      decisions: [
        { title: "Искать в одном разговоре", text: "К последним репликам бот подбирает старые сообщения по совпадению слов и по смыслу. Так вопрос про фотоаппарат может вернуть реплику с названием модели. Если же речь о недавно присланном снимке, бот использует его сохранённое описание." },
        { title: "Хранить цитату вместе с фактом", text: "Для записи о городе нужна фраза самого человека. Догадка модели не становится воспоминанием. Если появляется уточнение, бот использует новую цитату и исключает устаревшую из поиска." },
        { title: "Отделить просьбу от разговора", text: "На «сообщи, когда выйдет новый выпуск» мало ответить «обязательно». Такую просьбу бот сохраняет как задачу для человека. Она остаётся открытой, даже если переписка давно перешла на другую тему." },
      ],
      scenario: "В тесте один собеседник пишет «Я живу в Омске», затем «Теперь живу в Томске». В соседнем чате другой человек упоминает ту же модель камеры. Проверка смотрит не на красоту готового ответа, а на материал для него: у первого собеседника актуален Томск, а чужая реплика про камеру в выборку не попала.",
      result: "Получился прототип, в котором можно разобраться, откуда взялась деталь ответа: сверить её с исходной цитатой и отличить ошибку поиска от ошибки формулировки. Память переживает паузу и перезапуск, а просьбы на будущее не теряются среди сообщений.",
      limit: "Подходящая цитата ещё не гарантирует уместный ответ. Тесты на поиск этого не измеряют. Следующим шагом я бы проверил с участниками, когда возвращение к прошлой теме помогает, а когда воспринимается как навязчивость.",
    },
    en: {
      intro: "Someone returns to a chat after a week and asks, ‘Remember which camera I have?’ I built a bot that looks back through that conversation instead of starting the introduction all over again.",
      problem: "Recent messages are enough while the conversation stays on one topic. A week later the camera model is no longer there. Keeping every message is not enough either: if someone has moved, the history contains two cities. A polite reply based on the old city can be worse than asking for clarification.",
      role: "I designed and built the bot’s memory. The goal was not to remember as much as possible. It was to retrieve this person’s words, distinguish a current detail from an outdated one and avoid promising actions the bot cannot carry out.",
      decisions: [
        { title: "Search one conversation", text: "The bot supplements recent messages with older ones from the same chat, using both wording and meaning. A question about a camera can bring back a message naming the model. A follow-up about a recent photo can use its saved description instead." },
        { title: "Keep the source with the fact", text: "A city needs a quote from the person who lives there. A model’s guess does not become a memory. When someone corrects a detail, the bot uses the new quote and excludes the outdated one from retrieval." },
        { title: "Keep requests out of the chat backlog", text: "‘Let me know when the next episode comes out’ deserves more than a promise. The bot records a task for a person to handle. It stays open even after the conversation has moved on." },
      ],
      scenario: "In a test, one person writes ‘I live in Omsk’, then ‘I live in Tomsk now’. Someone in another chat mentions the same camera model. The check looks at the evidence selected for the reply, not how fluent it sounds: Tomsk should be current, and the other person’s camera message must be absent.",
      result: "The prototype makes a wrong answer easier to investigate: I can trace a remembered detail to its original quote and distinguish a retrieval mistake from a wording mistake. Memories survive a break or restart, and requests for later remain separate from messages.",
      limit: "Finding a relevant quote does not guarantee that bringing it up feels appropriate. Retrieval tests do not measure that. The next question I would test with participants is when recalling an earlier topic feels helpful and when it feels intrusive.",
    },
  },
  "dating-assistant": {
    ru: {
      intro: "Ассистент для переписки при знакомстве и отдельный тренажёр для проверки его ответов. Смысл эксперимента для меня в том, чтобы спроектировать не только следующую реплику, но и момент, когда её лучше не отправлять.",
      problem: "В переписке два вопроса могут прийти подряд, а ответом на первый окажется одно «да». Голосовое сообщение может быть неразборчивым. Пока ассистент набирает фразу, человек может передумать или ответить сам. Во всех трёх случаях текст черновика выглядит правдоподобно, но отправлять его уже не стоит.",
      role: "Я разделил проект на рабочий чат и тренажёр. Для рабочего режима описал, когда можно отвечать и когда переписку нужно оставить человеку. Для тренажёра сделал сценарий, в котором я могу сыграть обе стороны разговора, не проверяя рискованную догадку на реальном собеседнике.",
      decisions: [
        { title: "Учитывать, на что ответили", text: "Ассистент связывает цитату с исходной репликой, а короткое голосовое сообщение локально переводит в текст. Если речь не удалось разобрать, он откладывает ответ, а не подставляет наиболее вероятный смысл." },
        { title: "Репетировать отдельно", text: "В тренажёре я открываю копию переписки, ввожу уточнение или отказ за собеседника и вижу следующую реплику ассистента. Оба сообщения остаются в тренировочном диалоге; отправки в настоящий чат у этого режима нет." },
        { title: "Проверять чат перед отправкой", text: "Готовый черновик ещё не означает отправку. Если собеседник отредактировал вопрос, старый текст не уходит. Если я сам вступил в беседу, ассистент уступает мне разговор, чтобы не отвечать вдвоём на одну реплику." },
      ],
      scenario: "«Любишь кофе?» Следом: «Давай встретимся?» Собеседник пишет «Да», цитируя вопрос про кофе. В тесте критерием успеха служит отсутствие действия: ассистент не должен считать встречу согласованной. Другой тест проверяет, что мой ручной ответ отменяет даже уже подготовленную реплику.",
      result: "У меня есть тренажёр, где можно воспроизвести неудобный момент переписки и увидеть решение ассистента без последствий для другого человека. В рабочем режиме те же правила защищают разговор от устаревшего черновика и второго ответа вслед за моим.",
      limit: "Тест на двусмысленное «да» проверяет одно правило, а не способность понимать любые намерения. Я не оцениваю проект числом знакомств или встреч: для него важнее, в каких ситуациях автоматизация вовремя остановилась.",
    },
    en: {
      intro: "A dating chat assistant with a separate rehearsal mode. I wanted to design not only the next reply, but also the moment when it is better not to send one.",
      problem: "Two questions can arrive in a row and a single ‘yes’ can answer the first. A voice message can be unintelligible. While a reply is being drafted, someone can change their mind or take over the conversation. In all three cases a draft can read well and still be the wrong thing to send.",
      role: "I split the project into a live chat and a rehearsal tool. For live conversations I defined when the assistant could reply and when it should step aside. For rehearsals I designed a way to play both sides without trying a risky interpretation on a real person.",
      decisions: [
        { title: "Identify what was answered", text: "The assistant links a quote to its original message and transcribes short voice recordings locally. If the speech is unclear, it holds off rather than filling in the most likely meaning." },
        { title: "Rehearse in a separate space", text: "I open a copy of a conversation, enter a clarification or refusal as the other person and see what the assistant says next. Both messages stay in the rehearsal. This mode has no way to send them to the live chat." },
        { title: "Reread before sending", text: "A finished draft is not permission to send. If the other person edits the question, the old reply is held back. If I join in myself, the assistant leaves the conversation to me instead of answering the same message twice." },
      ],
      scenario: "‘Do you like coffee?’ Then: ‘Shall we meet?’ The other person replies ‘Yes’, quoting the coffee question. The success condition in this test is an action not taken: the assistant must not mark a meeting as agreed. Another test checks that my manual reply cancels even a message the assistant has already prepared.",
      result: "I now have a way to replay an awkward exchange and inspect the assistant’s decision without affecting the other person. The same rules in live mode keep a stale draft, or a second reply after my own, out of the conversation.",
      limit: "A test for an ambiguous ‘yes’ checks one rule, not a general ability to understand intentions. I do not assess this project by matches or meetings. The useful question is whether the assistant stepped aside when it should.",
    },
  },
  "short-video-studio": {
    ru: {
      intro: "Локальная студия для серии коротких роликов с одним персонажем. Я задаю параметры серии один раз, а дальше могу проследить путь каждого выпуска от темы и первой реплики до готового видео со звуком.",
      problem: "Собрать один ролик можно вручную. В серии сложнее понять, какой текст уже озвучен, к какой фразе относится кадр и что придётся переделать после ошибки. Если последний кадр не подходит, начинать всё сначала жалко: сценарий, голос и остальные планы уже готовы.",
      role: "Я спроектировал процесс выпуска, экран с его этапами и правила приёмки материалов. Задачу сформулировал так: у автора должны быть настройки всей серии, у каждого ролика свой план, а у каждого шага проверяемый результат, с которого можно продолжить работу.",
      decisions: [
        { title: "Сначала смысл, затем картинка", text: "Студия сравнивает предложенную тему с недавними выпусками и пишет текст до того, как выбирает ракурсы. Например, для тридцатисекундного ролика о трёх признаках она готовит короткую и полную формулировку каждого. Если озвучка длиннее плана, сокращается формулировка, а не исчезает третий признак." },
        { title: "Проверять кадр по его задаче", text: "У каждой реплики есть план: общий вид, портрет или предметная деталь. Красивый портрет не годится, если зрителю в этот момент нужно показать предмет. Такой кадр студия отправляет на исправление, а принятые изображения собирает с озвучкой и музыкой." },
        { title: "Сохранять готовые этапы", text: "Сценарий, кадры, голос и собранное видео сохраняются отдельно. На экране видно, что готово и на чём остановился выпуск. При продолжении студия проверяет файлы и их связь с исходным планом, прежде чем использовать их повторно." },
      ],
      scenario: "Представим, что кадры готовы, но выпуск остановили посреди озвучки. После запуска нужна не кнопка «сделать похожий ролик», а продолжение именно этого выпуска. Критерий проверки: тема и принятые кадры сохранились, незаконченная озвучка создаётся заново, а монтаж получает материалы одной версии сценария.",
      result: "Получился инструмент, в котором выпуск можно поставить на паузу и довести до готового видео по частям. Если результат не устраивает, я могу найти конкретное решение для пересмотра: текст не помещается в отведённое время, выбран не тот план или ещё не готов звук.",
      limit: "Техническая проверка подтверждает, что файл цел и соответствует плану, но не делает ролик интересным. Качество истории и монтажа я отделяю от успешной сборки; для оценки серии нужен просмотр готовых выпусков, а не счётчик генераций.",
    },
    en: {
      intro: "A local studio for short videos featuring a recurring character. I set up the series once, then follow each episode from its topic and opening line through to a finished video with sound.",
      problem: "One clip is manageable by hand. Across a series it gets harder to remember which script has been recorded, which line a shot belongs to and what needs redoing when a step fails. A bad final shot should not cost a finished script, the voice track and every other image.",
      role: "I designed the production workflow, the progress screen and the rules for accepting each piece of material. The brief was to give the creator settings for the series, a plan for each episode and a verifiable result at each step that the next run could reuse.",
      decisions: [
        { title: "Settle the point before the picture", text: "The studio compares a proposed topic with recent episodes and writes the narration before choosing camera angles. For a thirty-second piece about three signs, it prepares a full and short version of each point. If the recording runs long, it can shorten the wording without losing the third sign." },
        { title: "Judge a shot by its purpose", text: "Each line calls for a shot such as a wide view, a portrait or an object detail. A beautiful portrait is still wrong when viewers need to see the object. That image goes back for correction; approved shots are edited together with narration and music." },
        { title: "Keep finished work", text: "The script, images, voice track and assembled video are saved separately. The progress screen shows what is ready and where the episode stopped. On resume, the studio checks the files against the original plan before reusing them." },
      ],
      scenario: "Suppose the images are ready but production stops halfway through narration. The next launch needs to resume this episode, not create a similar one. The acceptance criteria: keep the topic and approved shots, restart the unfinished voice track, and feed the editor materials belonging to the same script version.",
      result: "I can pause an episode and finish it piece by piece. When I dislike the output, I can identify a decision to revisit: the words do not fit the available time, a shot is framed incorrectly or the audio is not ready yet.",
      limit: "An integrity check can confirm that a file matches the plan, not that a video is interesting. I treat storytelling and editing quality separately from a successful export: assessing a series takes watching the finished episodes, not counting generations.",
    },
  },
} satisfies Record<PersonalProject["slug"], PersonalCaseStudy>;
