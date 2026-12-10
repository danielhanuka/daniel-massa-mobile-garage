import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import { present, site } from "@/lib/content";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { EmergencyBar } from "@/components/layout/EmergencyBar";
import { Analytics } from "@vercel/analytics/next";
import "@/styles/globals.css";

/* ---- Metadata: built from site.json; placeholders ("[למלא…") are skipped ---- */

const businessName = present(site.businessName);
const tagline = present(site.tagline);
const owner = present(site.owner);
const serviceArea = present(site.serviceArea);
const domain = present(site.domain);

const brand = businessName
  ? [businessName, tagline].filter(Boolean).join(" · ")
  : [tagline, owner].filter(Boolean).join(" · ");

// Hero sentence from docs/04-copy-he.md (§1).
const baseDescription = "מצבר, פנצ'ר, תקלת חשמל או תדלוק שגוי. מגיע אליך עם כל הציוד ומטפל במקום.";
const description = serviceArea ? `${baseDescription} ${serviceArea}.` : baseDescription;

function siteUrl(value: string | null): URL | undefined {
  if (!value) return undefined;
  try {
    return new URL(value.startsWith("http") ? value : `https://${value}`);
  } catch {
    return undefined;
  }
}

export const metadata: Metadata = {
  metadataBase: siteUrl(domain),
  title: {
    default: brand,
    template: `%s · ${businessName ?? tagline ?? brand}`,
  },
  description,
  applicationName: businessName ?? undefined,
  formatDetection: { telephone: false },
  openGraph: {
    type: "website",
    locale: "he_IL",
    siteName: businessName ?? brand,
    title: brand,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // EmergencyBar pads with env(safe-area-inset-bottom)
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className={fontVariables}>
      <body className="bg-paper font-body text-ink">
        <a href="#main" className="skip-link">
          דלג לתוכן
        </a>

        <Header />

        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>

        {/* Footer pads its block end below `md` by --emergency-bar-h +
            env(safe-area-inset-bottom), so the fixed bar never covers it. */}
        <Footer />
        {/* Mobile only, fixed to the bottom. */}
        <EmergencyBar />
        <Analytics />
      </body>
    </html>
  );
}
