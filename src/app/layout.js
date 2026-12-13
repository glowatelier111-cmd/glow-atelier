import localFont from "next/font/local";
import Script from "next/script";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import PrivacyBanner from "@/components/PrivacyBanner/PrivacyBanner";
import { SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

const GTM_ID = "GTM-P9P2WPFG";
// Hydrafacial version: const DEFAULT_TITLE = "Glow Atelier Rijeka | Laserska epilacija, Hydrafacial i tretmani oblikovanja tijela";
const DEFAULT_TITLE = "Glow Atelier Rijeka | Laserska epilacija, Head Spa i tretmani oblikovanja tijela";
const DEFAULT_DESCRIPTION =
  // Hydrafacial version: "Glow Atelier je kozmetički salon u Rijeci za lasersku epilaciju, Hydrafacial, Head Spa i tretmane oblikovanja tijela. Besplatne konzultacije, individualan pristup i licencirano osoblje.";
  "Glow Atelier je kozmetički salon u Rijeci za lasersku epilaciju, Head Spa i tretmane oblikovanja tijela. Besplatne konzultacije, individualan pristup i licencirano osoblje.";

// Self-hosted (SIL OFL, see ./fonts/OFL-*.txt) instead of next/font/google so
// builds never depend on fetching from Google Fonts. Variable fonts trimmed to
// the weights used and to Latin + Latin Extended-A (covers č ć š ž đ).
const cormorantGaramond = localFont({
  src: "./fonts/CormorantGaramond-Variable.woff2",
  variable: "--font-heading",
  weight: "600 700",
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

const manrope = localFont({
  src: "./fonts/Manrope-Variable.woff2",
  variable: "--font-body",
  weight: "400 800",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Glow Atelier Rijeka",
  },
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "hr_HR",
    type: "website",
    images: [
      { url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630, alt: SITE_NAME },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${SITE_URL}/opengraph-image`],
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="hr"
      data-scroll-behavior="smooth"
      className={`${cormorantGaramond.variable} ${manrope.variable}`}
    >
      <body>
        {/* Google Consent Mode v2 defaults - must run before the GTM loader
            below, so every signal starts denied until the visitor chooses
            via PrivacyBanner. beforeInteractive guarantees this ordering. */}
        <Script id="consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: 'denied',
              wait_for_update: 500
            });
          `}
        </Script>

        <Script id="gtm-loader" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');
          `}
        </Script>

        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <Header />
        {children}
        <Footer />
        <PrivacyBanner />
      </body>
    </html>
  );
}
