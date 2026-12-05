import { Helmet } from 'react-helmet-async';
import { BASE_URL, DEFAULT_OG_IMAGE, DEFAULT_TITLE } from './seoData';

interface SEOProps {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'profile';
  twitterCard?: 'summary' | 'summary_large_image';
  jsonLd?: Record<string, unknown>;
}

const DEFAULT_DESCRIPTION =
  'Computer Science student building AI-powered products and real-world software. Exploring intelligent systems, full-stack development, and freelance work at ASTRA.';

export function SEO({
  title,
  description = DEFAULT_DESCRIPTION,
  canonicalUrl = BASE_URL,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  twitterCard = 'summary_large_image',
  jsonLd,
}: SEOProps) {
  const fullTitle = title ? `${title} | Rohit Sharma` : DEFAULT_TITLE;

  return (
    <Helmet>
      {/* Standard meta tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content="Rohit Sharma Portfolio" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card */}
      <meta name="twitter:card" content={twitterCard} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Additional SEO */}
      <meta name="robots" content="index, follow" />
      <meta name="author" content="Rohit Sharma" />
      <meta name="keywords" content="Rohit Sharma, Computer Science Student, AI, Machine Learning, Software Developer, Python, React, Portfolio" />

      {/* JSON-LD Structured Data */}
      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
}
