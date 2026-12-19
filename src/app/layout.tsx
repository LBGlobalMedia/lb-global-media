import type { Metadata } from "next";
import { Poppins, Montserrat, Lato } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { siteJsonLd } from "@/lib/siteJsonLd";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  // Lato on Google Fonts only ships 100/300/400/700/900 — no 500/600, unlike
  // Montserrat. 400 covers body copy; 700 covers font-semibold/font-bold body text.
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  // Lets relative URLs in page metadata (canonical, Open Graph images) resolve
  // to the live domain.
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Global Stories. Curated, Produced & Distributed.`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${montserrat.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-ink text-paper">
        <JsonLd data={siteJsonLd} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-paper focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-paper-foreground"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
