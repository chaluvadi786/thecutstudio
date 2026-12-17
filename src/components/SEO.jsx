
import { Helmet } from 'react-helmet-async';

function SEO({
  title,
  description,
  keywords,
  canonical,
  schema,
}) {
  const siteName = 'The Cut Studio';
  const defaultTitle =
    'The Cut Studio | Barbershop & Salon Booth Rentals in DFW, TX';

  const pageTitle = title || defaultTitle;

  return (
    <Helmet>
      {/* BASIC SEO */}
      <title>{pageTitle}</title>

      <meta
        name="description"
        content={description || ''}
      />

      {keywords && (
        <meta name="keywords" content={keywords} />
      )}

      <meta name="robots" content="index, follow" />

      {/* CANONICAL URL */}
      {canonical && (
        <link rel="canonical" href={canonical} />
      )}

      {/* OPEN GRAPH / SOCIAL SHARING */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={pageTitle} />
      <meta
        property="og:description"
        content={description || ''}
      />
      {canonical && (
        <meta property="og:url" content={canonical} />
      )}

      {/* TWITTER */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta
        name="twitter:description"
        content={description || ''}
      />

      {/* STRUCTURED DATA */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
}

export default SEO;
