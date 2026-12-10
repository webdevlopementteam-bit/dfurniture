import { Helmet } from "react-helmet-async";

function normalizeCanonicalUrl(rawUrl) {
  if (!rawUrl) return "";
  const normalized = rawUrl
    .trim()
    .replace(/^https?:\/\/(?:www\.)?dfurniture\.in/i, "https://www.dfurniture.in")
    .replace(/\/+$/, "");
  return normalized === "https://www.dfurniture.in" ? `${normalized}/` : normalized;
}

function SEO({ title, description, keywords, url, noindex = false }) {
  const href = normalizeCanonicalUrl(url);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />

      {/* Canonical URL */}
      {href && <link rel="canonical" href={href} />}

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {href && <meta property="og:url" content={href} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Dfurniture" />
      <meta property="og:image" content="https://www.dfurniture.in/og-image.jpg" />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content="https://www.dfurniture.in/og-image.jpg" />
    </Helmet>
  );
}

export default SEO;
