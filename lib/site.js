export const SITE_URL = "https://www.trivantagecapital.com";
export const SITE_NAME = "Trivantage Capital";

// Google Search Console "HTML tag" verification code: the content value
// of the <meta name="google-site-verification"> tag Search Console shows.
export const GOOGLE_SITE_VERIFICATION = "cmYeFd0vWFf_oWx-O3wQCyWYxUpLFGkH-v-PWTGrtt0";

export const HOME_DESCRIPTION =
  "Independent, SEBI-registered portfolio manager in Mumbai. Deep fundamental research, a premium on management quality and strong alignment with investors.";

// Title, description, canonical URL and the matching Open Graph tags used
// for link previews (LinkedIn, WhatsApp), so the two never drift apart.
export function pageMetadata({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
    },
  };
}
