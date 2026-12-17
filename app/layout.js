import Script from "next/script";
import { Geist, Geist_Mono, Manrope, Playfair_Display, Libre_Baskerville } from "next/font/google";
import "./globals.css";
import { SITE_URL, HOME_DESCRIPTION, GOOGLE_SITE_VERIFICATION } from "@/lib/site";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import DisclaimerModal from "../components/DisclaimerModal";
import USRedirectGuard from "../components/USRedirectGuard";
import USInfoBanner from "../components/USInfoBanner";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const libre_baskerville = Libre_Baskerville({
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
  weight: ["400", "700"]
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Trivantage Capital",
  description: HOME_DESCRIPTION,
  ...(GOOGLE_SITE_VERIFICATION && {
    verification: { google: GOOGLE_SITE_VERIFICATION },
  }),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>

      <head>
        {/* Runs before first paint so content restricted for US residents
            (data-us-hidden) is never shown to them. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try { if (sessionStorage.getItem("disclaimerAccepted") === "true" && sessionStorage.getItem("disclaimerResidency") === "us") document.documentElement.setAttribute("data-residency", "us"); } catch (e) {}`,
          }}
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
          rel="stylesheet"
        />
      </head>

      <body
        className={`${manrope.variable} ${libre_baskerville.variable} antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <USInfoBanner />
        <USRedirectGuard>{children}</USRedirectGuard>
        <Footer />
        <DisclaimerModal />
        <Script id="enablestack-config" strategy="beforeInteractive">
          {`window.ENABLESTACK_CONFIG = { colors: { primary: '#141e57' } };`}
        </Script>
        <Script src="/enablestack-widget.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
