import type { Metadata } from "next";
import { Cormorant_Garamond, Libre_Franklin } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { AUTHOR_PAGE } from "@/content/books";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const franklin = Libre_Franklin({
  subsets: ["latin"],
  variable: "--font-franklin",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shauna.mcguiness.net"),
  title: {
    default: "Shauna McGuiness · Author of In Passing",
    template: "%s · Shauna McGuiness",
  },
  description:
    "Shauna McGuiness writes ghost stories, magical realism and psychological horror. Her new novel, In Passing, is out now on Amazon.",
  openGraph: {
    title: "In Passing, the new novel by Shauna McGuiness",
    description: "Any day could be your last. Out now in paperback on Amazon.",
    url: "/",
    images: [{ url: "/images/books/in-passing.jpg", width: 900, height: 1391, alt: "Cover of In Passing" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${franklin.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans text-[17px] leading-relaxed">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <footer className="bg-[#100e0b] text-sm text-muted-light">
          <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-6">
            <span>© 2026 Shauna McGuiness</span>
            <span>
              <a href={AUTHOR_PAGE} target="_blank" rel="noopener" className="hover:text-cream">
                Amazon
              </a>
              {" · "}
              <a href="mailto:shauna@mcguiness.net" className="hover:text-cream">
                Email
              </a>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
