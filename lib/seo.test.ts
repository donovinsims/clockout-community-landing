import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSitemapUrl,
  CLOCKOUT_WEBSITE_URL,
  IS_INDEXING_ENABLED,
  parseCanonicalUrl,
  WHOP_COMMUNITY_URL,
} from './community-config';
import { SEO_COPY } from './landing-copy';
import {
  buildRobotsConfig,
  buildSiteMetadata,
  buildSitemapEntries,
  buildStructuredData,
  STATELINE_AREA_SERVED,
} from './seo';

test('SEO title and meta description follow SERP length and non-templated quality gates', () => {
  assert.ok(
    SEO_COPY.pageTitle.length >= 30 && SEO_COPY.pageTitle.length <= 60,
    `Title length ${SEO_COPY.pageTitle.length} should be within 30-60 chars`
  );
  assert.ok(
    SEO_COPY.metaDescription.length >= 120 &&
      SEO_COPY.metaDescription.length <= 160,
    `Meta description length ${SEO_COPY.metaDescription.length} should be within 120-160 chars`
  );
  assert.equal(
    SEO_COPY.metaDescription
      .toLowerCase()
      .startsWith(SEO_COPY.pageTitle.toLowerCase()),
    false,
    'Meta description must not open by restating the title tag verbatim'
  );
  assert.ok(
    /rockford|stateline/i.test(SEO_COPY.pageTitle),
    'Title tag must contain regional target geography'
  );
  assert.ok(
    /free/i.test(SEO_COPY.metaDescription) &&
      /service business/i.test(SEO_COPY.metaDescription),
    'Meta description should state free positioning and service business audience'
  );
});

test('preview indexing safety defaults to noindex/disallow and empty sitemap', () => {
  assert.equal(
    IS_INDEXING_ENABLED,
    false,
    'Preview environment must keep NEXT_PUBLIC_ENABLE_INDEXING disabled by default'
  );

  const previewMeta = buildSiteMetadata({
    isIndexingEnabled: false,
    canonicalUrl: undefined,
  });
  assert.equal(previewMeta.alternates, undefined);
  assert.deepEqual(previewMeta.robots, {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  });

  const previewRobots = buildRobotsConfig(false, 'https://clockout.us/community');
  assert.deepEqual(previewRobots, {
    rules: {
      userAgent: '*',
      disallow: '/',
    },
  });

  const previewSitemap = buildSitemapEntries(
    false,
    'https://clockout.us/community'
  );
  assert.deepEqual(previewSitemap, []);
});

test('production indexing config sets canonical, og:url, sitemap, and full crawler access', () => {
  const canonical = 'https://clockout.us/community';
  assert.equal(parseCanonicalUrl('https://clockout.us/community/'), canonical);
  assert.equal(
    buildSitemapUrl(canonical),
    'https://clockout.us/community/sitemap.xml'
  );
  assert.equal(
    buildSitemapUrl('https://community.clockout.us/'),
    'https://community.clockout.us/sitemap.xml'
  );

  const prodMeta = buildSiteMetadata({
    isIndexingEnabled: true,
    canonicalUrl: canonical,
  });
  assert.equal(prodMeta.alternates?.canonical, canonical);
  assert.equal(
    (prodMeta.openGraph as { url?: string } | undefined)?.url,
    canonical
  );
  assert.equal(
    (prodMeta.robots as { index?: boolean; follow?: boolean } | undefined)?.index,
    true
  );
  assert.equal(
    (prodMeta.robots as { index?: boolean; follow?: boolean } | undefined)
      ?.follow,
    true
  );

  const prodRobots = buildRobotsConfig(true, canonical);
  assert.deepEqual(prodRobots, {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: 'https://clockout.us/community/sitemap.xml',
  });

  const prodSitemap = buildSitemapEntries(true, canonical);
  assert.equal(prodSitemap.length, 1);
  assert.equal(prodSitemap[0].url, canonical);
  assert.equal(prodSitemap[0].priority, 1);
});

test('structured data emits valid truthful JSON-LD graph with zero deprecated or fabricated schema types', () => {
  const canonical = 'https://clockout.us/community';
  const jsonLd = buildStructuredData(canonical);
  assert.equal(jsonLd['@context'], 'https://schema.org');
  assert.ok(Array.isArray(jsonLd['@graph']));

  const types = jsonLd['@graph'].map((node) => node['@type']);
  assert.deepEqual(types, ['Organization', 'Person', 'WebSite', 'WebPage']);

  const serialized = JSON.stringify(jsonLd);
  for (const forbidden of [
    'FAQPage',
    'HowTo',
    'SpecialAnnouncement',
    'LocalBusiness',
    'AggregateRating',
    'Review',
    'streetAddress',
    'openingHours',
  ]) {
    assert.equal(
      serialized.includes(`"${forbidden}"`),
      false,
      `Structured data must not include unsupported or deprecated token "${forbidden}"`
    );
  }

  const org = jsonLd['@graph'][0] as Record<string, unknown>;
  assert.equal(org.url, CLOCKOUT_WEBSITE_URL);
  assert.equal(
    (org.areaServed as typeof STATELINE_AREA_SERVED).some(
      (place) => place.name === 'Beloit, Wisconsin'
    ),
    true,
    'Organization areaServed must include Beloit, Wisconsin'
  );
  assert.equal(
    (org.areaServed as typeof STATELINE_AREA_SERVED).some(
      (place) => place.name === 'Winnebago County, Illinois'
    ),
    true,
    'Organization areaServed must include Winnebago County, Illinois'
  );

  const webPage = jsonLd['@graph'][3] as Record<string, unknown>;
  assert.equal(webPage.url, canonical);
  assert.equal(webPage.isAccessibleForFree, true);
  assert.equal(webPage.significantLink, WHOP_COMMUNITY_URL);
});
