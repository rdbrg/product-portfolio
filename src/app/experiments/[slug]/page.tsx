import { notFound } from "next/navigation";
import { PersonalProjectDetail } from "@/components/PersonalProjectDetail";
import { personalCaseStudies } from "@/data/personalCaseStudies";
import { personalProjects } from "@/data/personalProjects";

type PageProps = { params: { slug: string } };

function getProject(slug: string) {
  return personalProjects.find((project) => project.slug === slug) ?? notFound();
}

export function generateStaticParams() {
  return personalProjects.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: PageProps) {
  const { ru } = getProject(params.slug);
  const title = `${ru.title} | Личные проекты с ИИ`;
  return {
    title,
    description: ru.summary,
    openGraph: { title, description: ru.summary },
    twitter: { card: "summary", title, description: ru.summary },
  };
}

export default function PersonalProjectPage({ params }: PageProps) {
  const project = getProject(params.slug);
  return <PersonalProjectDetail project={project} study={personalCaseStudies[project.slug]} />;
}
