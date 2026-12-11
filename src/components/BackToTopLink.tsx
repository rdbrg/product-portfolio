"use client";

import { useLanguage } from "@/lib/language";

export function BackToTopLink() {
  const { language } = useLanguage();
  return (
    <div className="border-t border-[color:var(--line,#cdd1d6)] bg-white">
      <div className="mx-auto flex max-w-6xl justify-end px-5 py-3 sm:px-10">
        <a href="#top" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
          {language === "ru" ? "К началу страницы" : "Back to top"} <span aria-hidden="true">↑</span>
        </a>
      </div>
    </div>
  );
}
