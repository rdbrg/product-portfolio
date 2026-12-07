export const basisStudy = {
  ru: {
    example: "Пример разбора интервью: когда приедет заказ?",
    notes: [
      { label: "Ситуация в пересказе", text: "Закупщик видит, что заказ принят, но всё равно звонит менеджеру. Ему нужно сказать монтажникам, на какой день планировать работы." },
      { label: "Моё наблюдение", text: "Статус заказа и подтверждённая дата поставки отвечают на разные вопросы. Даже верный статус не помогает назначить монтаж." },
      { label: "Гипотеза · черновик с ИИ", text: "Если отличать ожидаемую дату поставки от подтверждённой, закупщик поймёт, можно ли уже назначать работы без звонка менеджеру." },
      { label: "Пользовательская история", text: "Как закупщик, я хочу видеть, подтвердил ли поставщик дату, чтобы не вызвать бригаду раньше, чем приедет оборудование." },
    ],
    chapters: [
      { title: "Что нужно было услышать", paragraphs: [
        "Для покупателя закупка не заканчивалась оформлением заказа. Оборудование ещё предстояло согласовать, оплатить и получить. По звонку менеджеру не всегда было понятно, на каком из этих шагов человек застрял.",
        "Я разговаривал с покупателями, поставщиками и сотрудниками Базис Телеком об одной и той же закупке. Так на карте пути появлялись не только экраны, но и моменты, когда один человек ждал ответа от другого.",
      ] },
      { title: "Как я разбирал записи с ИИ", paragraphs: [
        "В начале 2024 года я стал расшифровывать записи интервью с помощью ИИ. Вместо того чтобы переслушивать весь разговор ради одной фразы, я находил нужное место в тексте. Если от слова зависел смысл, возвращался к записи.",
        "Наблюдение формулировал сам. Затем просил ИИ предложить варианты гипотезы и пользовательской истории. Оставлял формулировку, в которой можно назвать конкретную задачу человека и проверить, решает ли её интерфейс. Расшифровка экономила время на разборе, но не подтверждала гипотезу.",
      ] },
      { title: "Одна закупка, три рабочих места", paragraphs: [
        "Покупателю я спроектировал путь от подбора оборудования до контроля заказа. В кабинете продавца тот же заказ означал другую работу: подготовить документы и оформить отгрузку. Менеджеру в бэкофисе нужны были карточка компании и список активных заказов, чтобы отвечать на вопросы с контекстом перед глазами.",
        "Это разделение помогло очертить первый релиз. Без каталога, оформления и обработки заказа закупка не состоится. Без рекламного кабинета продавца состоится, поэтому его оставили на следующий этап.",
      ] },
      { title: "Что дошло до релиза", paragraphs: [
        "В релиз вошли маркетплейс покупателя, кабинет продавца и внутренний бэкофис. Для них я собрал общую дизайн-систему из 40+ компонентов. Одни и те же таблицы, фильтры и обозначения статусов использовались в трёх интерфейсах.",
        "Вклад ИИ был в моей работе с обратной связью: меньше ручной расшифровки, быстрее переход от наблюдения к черновику для обсуждения. Покупатели и продавцы работали с обычными интерфейсами маркетплейса, без AI-помощника.",
      ] },
    ],
    materials: "Карта закупки и экраны маркетплейса",
  },
  en: {
    example: "Interview analysis example: when will the order arrive?",
    notes: [
      { label: "Situation, paraphrased", text: "A buyer sees that the order was accepted but still calls the account manager. The installation crew needs to know which day to come in." },
      { label: "My observation", text: "An order status and a confirmed delivery date answer different questions. Even an accurate status is not enough to schedule installation." },
      { label: "Hypothesis · drafted with AI", text: "If buyers can tell an estimated delivery date from a confirmed one, they will know whether to book the crew without calling the account manager." },
      { label: "User story", text: "As a buyer, I want to see whether the supplier has confirmed the date so I don't book the crew before the equipment arrives." },
    ],
    chapters: [
      { title: "What I listened for", paragraphs: [
        "Placing an order was only one step for a buyer. The equipment still needed approval, payment and delivery. A call to an account manager did not, by itself, explain which step was holding things up.",
        "I asked buyers, suppliers and Bazis Telecom staff to walk me through the same purchase. The journey map captured not just screens, but the moments when one person was waiting for another to respond.",
      ] },
      { title: "How I used AI to review interviews", paragraphs: [
        "In early 2024 I started using AI to transcribe recorded interviews. I could find a passage in the transcript rather than replay the whole conversation for one phrase. When the exact wording mattered, I went back to the recording.",
        "I wrote the observation myself, then asked AI for alternative ways to phrase a hypothesis and a user story. I kept a draft only if it named a specific task and gave me a way to check whether the design helped. A transcript saved review time; it was not evidence that a hypothesis was true.",
      ] },
      { title: "One purchase, three workspaces", paragraphs: [
        "I designed the buyer’s path from finding equipment to tracking the order. For the seller, that same order meant preparing documents and dispatching goods. Account managers needed the company record and a list of active orders so they could answer questions in context.",
        "That distinction helped define the first release. A purchase could not happen without a catalogue, checkout and order processing. It could happen without a seller advertising console, so we left that for a later iteration.",
      ] },
      { title: "What shipped", paragraphs: [
        "The buyer marketplace, seller workspace and internal back office all shipped. I built a shared design system with over 40 components so teams could reuse tables, filters and status indicators across the three interfaces.",
        "AI changed how I handled feedback: less manual transcription and a shorter path from an observation to a draft the team could discuss. Buyers and sellers used the marketplace interfaces, not an AI assistant.",
      ] },
    ],
    materials: "Procurement journey map and marketplace screens",
  },
};

const screen = (file: string, ru: string, en: string) => ({ src: `/screens/${file}`, ru, en });

export const basisMaterials = [
  { ru: "Путь закупки и кабинет покупателя", en: "Procurement journey and buyer workspace", screens: [
    screen("cjm-grid-container.jpg", "Карта пути корпоративного покупателя", "Corporate buyer journey map"),
    screen("bazis/Главная страница.png", "Главная страница", "Marketplace home"),
    screen("bazis/Страница поиска.png", "Поиск оборудования", "Equipment search"),
    screen("bazis/Страница товара.png", "Характеристики и условия поставки", "Specifications and delivery terms"),
    screen("bazis/Личный кабинет покупателя.png", "Кабинет покупателя", "Buyer workspace"),
    screen("bazis/Оформление заказа.png", "Оформление заказа", "Checkout"),
    screen("bazis/Страница заказов.png", "Заказы покупателя", "Buyer orders"),
  ] },
  { ru: "Бэкофис", en: "Back office", screens: [
    screen("bazis/Активные заказы.png", "Активные заказы", "Active orders"),
    screen("bazis/Карточка компании покупателя.png", "Карточка компании", "Buyer company record"),
    screen("bazis/Страница с товарами.png", "Каталог в бэкофисе", "Back-office catalogue"),
    screen("bazis/Добавление товара.png", "Добавление товара", "Adding a product"),
    screen("bazis/Заявки на модерацию.png", "Заявки на модерацию", "Moderation queue"),
    screen("bazis/Фильтры для работы с контентом.png", "Фильтры для контент-команды", "Content team filters"),
    screen("bazis/Настройка коэффециентов фабрик.png", "Настройка наценки по фабрикам", "Manufacturer margin settings"),
  ] },
  { ru: "Кабинет продавца", en: "Seller workspace", screens: [
    screen("bazis/Список заведенных товаров.png", "Ассортимент продавца", "Seller assortment"),
    screen("bazis/Импорт товаров из файла.png", "Импорт товаров", "Product import"),
    screen("bazis/Управление отправками.png", "Управление отправками", "Shipment management"),
    screen("bazis/Работа с документооборотом.png", "Документы по поставкам", "Delivery documents"),
    screen("bazis/Финансы, выписки.png", "Финансы и выписки", "Finances and statements"),
    screen("bazis/Статистика по продажам.png", "Статистика продаж", "Sales statistics"),
    screen("bazis/Система участия в аукционах.png", "Участие в аукционах", "Auction participation"),
    screen("bazis/Работа с отзывами покупателей.png", "Отзывы покупателей", "Buyer reviews"),
  ] },
  { ru: "После MVP", en: "Post-MVP designs", screens: [
    screen("bazis/Рекламный кабинет продавца.png", "Рекламный кабинет продавца", "Seller advertising console"),
    screen("knowlegeportal/обучающий портал.png", "Обучающий портал", "Seller learning portal"),
  ] },
];
