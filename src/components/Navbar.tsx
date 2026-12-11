"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/language";
import { withBasePath } from "@/lib/paths";

export function Navbar() {
  const { language, setLanguage } = useLanguage();
  const ru = language === "ru";

  return (
    <header className="site-header">
      <a className="skip-link" href="#content">{ru ? "К содержанию" : "Skip to content"}</a>
      <div className="page-grid header-row">
        <Link className="wordmark" href="/#top" aria-label={ru ? "Вадим Родберг, на главную" : "Vadim Rodberg, home"}>
          <Image className="wordmark-photo" src={withBasePath("/vadim-avatar.webp")} alt="" width={32} height={32} loading="eager" />
          <span>{ru ? "Вадим Родберг" : "Vadim Rodberg"}</span>
        </Link>
        <nav className="site-nav" aria-label={ru ? "Основная навигация" : "Main navigation"}>
          <Link href="/#product-cases">{ru ? "Кейсы" : "Cases"}</Link>
          <Link href="/#experience">{ru ? "Опыт" : "About"}</Link>
          <Link href="/#contact">{ru ? "Контакты" : "Contact"}</Link>
        </nav>
        <div className="header-actions">
          <div className="language-toggle" role="group" aria-label={ru ? "Язык" : "Language"}>
            <button type="button" lang="ru" aria-label="Русский" aria-pressed={ru} onClick={() => setLanguage("ru")}>RU</button><span aria-hidden="true">/</span><button type="button" lang="en" aria-label="English" aria-pressed={!ru} onClick={() => setLanguage("en")}>EN</button>
          </div>
          <a className="cv-link" href={withBasePath(`/Вадим_Родберг_CV_${language.toUpperCase()}.pdf`)} download aria-label={ru ? "Скачать резюме (PDF)" : "Download CV (PDF)"}>CV <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </header>
  );
}
