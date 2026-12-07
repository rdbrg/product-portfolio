export const personalProjects = [
  {
    slug: "chatbot-memory",
    ru: { title: "Чат-бот с памятью", summary: "Находит в переписке нужную реплику, запоминает поправки собеседника и может обсудить присланное фото даже без подписи." },
    en: { title: "Chatbot with memory", summary: "Finds earlier messages, remembers corrections and can discuss a photo even when it arrives without a caption." },
  },
  {
    slug: "dating-assistant",
    ru: { title: "Ассистент для знакомств", summary: "Учитывает цитаты и голосовые сообщения. В тренажёре можно опробовать продолжение разговора, ничего не отправляя собеседнику." },
    en: { title: "Dating chat assistant", summary: "Follows quoted replies and transcribes voice messages. A practice mode lets me try the next turn without messaging the other person." },
  },
  {
    slug: "short-video-studio",
    ru: { title: "Студия коротких видео", summary: "Собирает серию роликов с одним персонажем: подбирает темы, пишет сценарии, проверяет кадры и монтирует их с голосом и музыкой." },
    en: { title: "Short video studio", summary: "Makes a series with a recurring character: picks topics, writes scripts, checks shots and edits them together with narration and music." },
  },
] as const;

export type PersonalProject = (typeof personalProjects)[number];
