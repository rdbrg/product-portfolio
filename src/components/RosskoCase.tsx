import { EditorialCase } from "@/components/EditorialCase";
import { MockScreensGrid } from "@/components/MockScreensGrid";
import type { Project } from "@/data/projects";
import { useLanguage } from "@/lib/language";
import { withBasePath } from "@/lib/paths";

const copy = {
  ru: {
    example: "Пример диалога",
    employee: "Анатолий Смирнов, Шушары", assistant: "AI-помощник",
    messages: [
      "возврат поставщику опять не прошел, еще раз отправить или как?",
      "Пока не надо. Откройте протокол отказа в 1С. Что там написано?",
      "пишет «не указан код маркировки». на коробке то он есть",
      "А в самом возврате? Найдите строку с этой деталью и посмотрите, есть ли там код.",
      "ага, там пусто. а как добавить если у меня только просмотр?",
      "С вашим доступом добавить не получится. Скиньте номер возврата коллеге, который его оформлял. Попросите сверить код на коробке и внести его в пустую строку. Пока строка пустая, отправлять заново нет смысла.",
    ],
    source: "Основание ответа", rule: "Инструкция по возвратам / Проверка кодов маркировки",
    context: "Почему одного статуса мало", design: "Как я проектировал ответы", validation: "Что изменилось после проверки", result: "Что передал команде",
    artifacts: "Рабочие карты процесса", cjm: "Посмотреть путь сотрудника (CJM)",
  },
  en: {
    example: "Example conversation",
    employee: "Anatoly Smirnov, Shushary", assistant: "AI assistant",
    messages: [
      "supplier return didn't go through again. do i just resend it?",
      "Not yet. Open the rejection report in 1C. What does it say?",
      "says “marking code missing”. it's on the box though",
      "What about the return itself? Find the line for that part and check if there's a code there.",
      "yeah it's blank. how do i add it if i only have read access?",
      "You can't add it with read-only access. Send the return number to the person who created it and ask them to check the code on the box and enter it on that line. No need to resend it while the code is missing.",
    ],
    source: "Basis for the answer", rule: "Returns procedure / Checking marking codes",
    context: "What a status leaves out", design: "How I designed the answers", validation: "What changed after review", result: "What I handed over",
    artifacts: "Working process maps", cjm: "View the employee journey map (CJM)",
  },
};

export function RosskoCase({ project }: { project: Project }) {
  const { language } = useLanguage();
  const t = copy[language];
  const study = project.caseStudy;
  const chapters = [
    { title: t.context, paragraphs: [...study.context, ...study.problemUser, ...study.hypothesis] },
    { title: t.design, paragraphs: [project.process, ...study.research, ...study.role, ...study.solution, project.cornerCases] },
    { title: t.validation, paragraphs: [...study.problemBusiness, ...study.validation, ...study.results] },
    { title: t.result, paragraphs: [project.result, ...study.conclusion, ...study.insights] },
  ];

  return (
    <EditorialCase project={project} exampleTitle={t.example} chapters={chapters} materialsTitle={t.artifacts}
      example={
        <>
          <ol className="space-y-4">
            {t.messages.map((message, index) => (
              <li key={index} className={index % 2 === 0 ? "ml-auto w-fit max-w-[90%] rounded-2xl rounded-tr-sm bg-ink/[0.06] px-4 py-3" : "max-w-[95%] border-l-2 border-purple pl-4"}>
                <strong className="block text-xs text-ink/70">{index % 2 === 0 ? t.employee : t.assistant}</strong>
                <p className="mt-1 leading-relaxed">{message}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 border-t border-ink/20 pt-4 text-sm leading-relaxed"><strong>{t.source}:</strong> {t.rule}</p>
        </>
      }
    >
      <MockScreensGrid project={project} />
      <a href={withBasePath("/screens/cjm-regulated-task-flow.png")} className="inline-block underline underline-offset-4 hover:text-purple">{t.cjm}</a>
    </EditorialCase>
  );
}
