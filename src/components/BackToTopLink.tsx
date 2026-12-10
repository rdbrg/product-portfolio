"use client";

import { useLanguage } from "@/lib/language";

export function BackToTopLink() {
  const { language } = useLanguage();
  return (
    <div className="mx-auto max-w-[1800px] border-t border-white/15 px-6 py-5 sm:px-10 lg:px-14">
      <a href="#top" className="inline-block rounded-sm py-2 text-sm font-semibold text-white/75 underline-offset-4 hover:underline focus-visible:outline-purple">
        {language === "ru" ? "К началу страницы" : "Back to top"} <span aria-hidden="true">↑</span>
      </a>
    </div>
  );
}
