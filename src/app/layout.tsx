import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import { Navbar } from "@/components/Navbar";
import { BackToTopLink } from "@/components/BackToTopLink";
import { LanguageProvider } from "@/lib/language";
import { withBasePath } from "@/lib/paths";
import "./globals.css";
import "./project-cases.css";

const siteUrl = "https://rdbrg.github.io/product-portfolio";
const title = "Вадим Родберг | Senior Product Designer";
const description =
  "Senior Product Designer с 7-летним опытом в B2B, enterprise и e-commerce: продуктовая стратегия, системный UX, исследования, запуск и развитие по метрикам.";
const previewImage = `${siteUrl}/foto.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  icons: {
    icon: [{ url: withBasePath("/favicon.png"), type: "image/png" }],
    shortcut: withBasePath("/favicon.png"),
    apple: withBasePath("/favicon.png"),
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: "Вадим Родберг | Portfolio",
    images: [
      {
        url: previewImage,
        width: 1200,
        height: 1200,
        alt: "Вадим Родберг",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [previewImage],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body id="top">
        <LanguageProvider>
          <Navbar />
          <div id="content" tabIndex={-1}>{children}</div>
          <BackToTopLink />
        </LanguageProvider>
      </body>
    </html>
  );
}
