import type { Metadata, MetadataRoute } from 'next';
import {
  APPROVED_CANONICAL_URL,
  buildSitemapUrl,
  CLOCKOUT_CONTACT_EMAIL,
  CLOCKOUT_WEBSITE_URL,
  COMMUNITY_OFFICIAL_NAME,
  COMMUNITY_PUBLIC_IDENTITY,
  FOUNDER_THREADS_URL,
  IS_INDEXING_ENABLED,
  parseCanonicalUrl,
  WHOP_COMMUNITY_URL,
} from './community-config';
import { FOUNDER_COPY, SEO_COPY } from './landing-copy';

export interface SeoRuntimeOptions {
  isIndexingEnabled?: boolean;
  canonicalUrl?: string;
  appUrl?: string;
}

export const STATELINE_AREA_SERVED = [
  { '@type': 'City', name: 'Roscoe, Illinois' },
  { '@type': 'City', name: 'Rockford, Illinois' },
  { '@type': 'City', name: 'Rockton, Illinois' },
  { '@type': 'City', name: 'Loves Park, Illinois' },
  { '@type': 'City', name: 'Machesney Park, Illinois' },
  { '@type': 'City', name: 'South Beloit, Illinois' },
  { '@type': 'City', name: 'Beloit, Wisconsin' },
  { '@type': 'AdministrativeArea', name: 'Winnebago County, Illinois' },
  { '@type': 'Place', name: 'Greater Stateline Region' },
] as const;

export function resolveMetadataBase(options?: SeoRuntimeOptions): URL | undefined {
  const canonical =
    options && 'canonicalUrl' in options
      ? parseCanonicalUrl(options.canonicalUrl)
      : APPROVED_CANONICAL_URL;
  const fallbackAppUrl =
    options && 'appUrl' in options ? options.appUrl : process.env.APP_URL;
  const candidate = canonical || fallbackAppUrl;
  if (!candidate) return undefined;
  try {
    return new URL(candidate);
  } catch {
    return undefined;
  }
}

export function buildSiteMetadata(options?: SeoRuntimeOptions): Metadata {
  const isIndexingEnabled =
    options?.isIndexingEnabled ?? IS_INDEXING_ENABLED;
  const canonicalUrl =
    options && 'canonicalUrl' in options
      ? parseCanonicalUrl(options.canonicalUrl)
      : APPROVED_CANONICAL_URL;

  return {
    metadataBase: resolveMetadataBase(options),
    title: SEO_COPY.pageTitle,
    description: SEO_COPY.metaDescription,
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    robots: isIndexingEnabled
      ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        }
      : {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        },
    openGraph: {
      title: SEO_COPY.ogTitle,
      description: SEO_COPY.ogDescription,
      type: 'website',
      siteName: 'Clockout',
      locale: 'en_US',
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: SEO_COPY.ogTitle,
      description: SEO_COPY.ogDescription,
    },
  };
}

export function buildRobotsConfig(
  isIndexingEnabled = IS_INDEXING_ENABLED,
  canonicalUrl = APPROVED_CANONICAL_URL
): MetadataRoute.Robots {
  if (!isIndexingEnabled) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  const sitemap = buildSitemapUrl(canonicalUrl);

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    ...(sitemap ? { sitemap } : {}),
  };
}

export function buildSitemapEntries(
  isIndexingEnabled = IS_INDEXING_ENABLED,
  canonicalUrl = APPROVED_CANONICAL_URL,
  lastModified = new Date('2026-12-13T00:00:00.000Z')
): MetadataRoute.Sitemap {
  const normalizedCanonical = parseCanonicalUrl(canonicalUrl);
  if (!isIndexingEnabled || !normalizedCanonical) {
    return [];
  }

  return [
    {
      url: normalizedCanonical,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}

export function buildStructuredData(canonicalUrl = APPROVED_CANONICAL_URL) {
  const normalizedCanonical = parseCanonicalUrl(canonicalUrl);
  const organizationId = `${CLOCKOUT_WEBSITE_URL}#organization`;
  const founderId = `${CLOCKOUT_WEBSITE_URL}#founder-donovin-sims`;
  const websiteId = `${CLOCKOUT_WEBSITE_URL}#website`;

  const webPageNode: Record<string, unknown> = {
    '@type': 'WebPage',
    ...(normalizedCanonical ? { '@id': `${normalizedCanonical}#webpage` } : {}),
    ...(normalizedCanonical ? { url: normalizedCanonical } : {}),
    name: SEO_COPY.pageTitle,
    description: SEO_COPY.metaDescription,
    inLanguage: 'en-US',
    isAccessibleForFree: true,
    isPartOf: { '@id': websiteId },
    publisher: { '@id': organizationId },
    author: { '@id': founderId },
    significantLink: WHOP_COMMUNITY_URL,
    about: {
      '@type': 'Thing',
      name: `${COMMUNITY_PUBLIC_IDENTITY} (${COMMUNITY_OFFICIAL_NAME})`,
      description:
        'A free online educational community helping local and service business owners across Rockford, Roscoe, Beloit, and the greater Stateline region apply practical AI workflows to everyday operations.',
    },
    audience: {
      '@type': 'BusinessAudience',
      audienceType:
        'Independent local business and service business owners in Roscoe, Rockford, Rockton, Loves Park, Machesney Park, South Beloit, Beloit, Winnebago County, and the greater Stateline region',
    },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: 'Clockout',
        url: CLOCKOUT_WEBSITE_URL,
        email: CLOCKOUT_CONTACT_EMAIL,
        slogan: FOUNDER_COPY.operatingRule,
        description:
          'Clockout helps independent local and service businesses in Roscoe, Rockford, and the Stateline region fix operational bottlenecks and automate repetitive work.',
        founder: { '@id': founderId },
        location: {
          '@type': 'Place',
          name: 'Roscoe, Illinois',
        },
        areaServed: STATELINE_AREA_SERVED,
        sameAs: [WHOP_COMMUNITY_URL],
      },
      {
        '@type': 'Person',
        '@id': founderId,
        name: 'Donovin Sims',
        jobTitle: 'Founder',
        description:
          'Founder of Clockout in Roscoe, Illinois. Previously worked in product and operations at Uber and digital product at Walgreens.',
        worksFor: { '@id': organizationId },
        homeLocation: {
          '@type': 'Place',
          name: 'Roscoe, Illinois',
        },
        knowsAbout: [
          'Practical AI for local businesses',
          'Service business operations',
          'Operational bottleneck analysis',
          'Small business workflow automation',
        ],
        sameAs: [FOUNDER_THREADS_URL],
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        name: 'Clockout',
        url: CLOCKOUT_WEBSITE_URL,
        inLanguage: 'en-US',
        publisher: { '@id': organizationId },
      },
      webPageNode,
    ],
  };
}
