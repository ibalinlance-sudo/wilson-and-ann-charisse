import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Courier_Prime, Pinyon_Script, Playfair_Display } from "next/font/google";
import { getContent } from "@/lib/content";
import { shareMeta, siteUrl } from "@/lib/seo";
import { themeCss } from "@/lib/theme";
import "./globals.css";

// Passport to Marriage: a high-contrast Didone for headings (like the W&A monogram), Garamond for reading,
// a copperplate script (like the couple's lettering) and a typewriter face for the passport's printed data.
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-display" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-body" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-script" });
const mono = Courier_Prime({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono" });

export async function generateMetadata(): Promise<Metadata> {
  const w = await getContent();
  const couple = `${w.groom} & ${w.bride}`;
  return {
    metadataBase: new URL(siteUrl),
    applicationName: couple,
    keywords: [...new Set([couple, `${w.groom} and ${w.bride}`, `${w.bride} and ${w.groom}`, `${w.groomFull} and ${w.brideFull}`, `${w.groom} and ${w.bride} wedding`, `${w.groomFull.split(" ").pop()} ${w.brideFull.split(" ").pop()} wedding`, "wedding", "wedding invitation", "Pangasinan wedding", "Binmaley wedding", "Lingayen wedding", "Passport to Marriage", `${w.groom} and ${w.bride} wedding invitation`, "RSVP", w.dateLabel, w.ceremony.name, w.reception.name, w.hashtag].filter(Boolean))],
    authors: [{ name: couple }],
    creator: couple,
    category: "wedding",
    appleWebApp: { capable: true, title: couple, statusBarStyle: "black-translucent" },
    formatDetection: { telephone: false, email: false, address: false },
    ...shareMeta(w),
  };
}

export const viewport: Viewport = { themeColor: "#e3745e", colorScheme: "light", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // fonts & colours chosen in the dashboard (validated in lib/theme.ts)
  const theme = themeCss((await getContent()).theme);
  // the dashboard keeps the original fonts, whatever the site uses
  const css = theme && `${theme}html:root:has(.db){--font-display:${playfair.style.fontFamily};--font-body:${cormorant.style.fontFamily};--font-script:${script.style.fontFamily}}`;
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable} ${script.variable} ${mono.variable}`}>
      {css && <head><style id="wedding-theme" dangerouslySetInnerHTML={{ __html: css }} /></head>}
      <body>{children}</body>
    </html>
  );
}
