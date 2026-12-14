import { AudienceSection } from '@/components/AudienceSection';
import { FaqSection } from '@/components/FaqSection';
import { FinalCtaSection } from '@/components/FinalCtaSection';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { OnboardingSection } from '@/components/OnboardingSection';
import { PageViewTracker } from '@/components/PageViewTracker';
import { StickyMobileCta } from '@/components/StickyMobileCta';
import { TopicsSection } from '@/components/TopicsSection';
import {
  APPROVED_CANONICAL_URL,
  CLOCKOUT_CONTACT_EMAIL,
  CLOCKOUT_WEBSITE_URL,
  COMMUNITY_OFFICIAL_NAME,
  COMMUNITY_PUBLIC_IDENTITY,
} from '@/lib/community-config';

function buildStructuredData() {
  const organizationId = `${CLOCKOUT_WEBSITE_URL}#organization`;
  const founderId = `${CLOCKOUT_WEBSITE_URL}#founder-donovin-sims`;

  const webPageNode: Record<string, unknown> = {
    '@type': 'WebPage',
    name: 'AI for Rockford & Stateline Businesses | Clockout',
    description:
      "Learn practical ways to use AI in your business. Join Clockout's free online community for local business owners in Rockford, Roscoe, and the Stateline.",
    inLanguage: 'en-US',
    about: `${COMMUNITY_PUBLIC_IDENTITY} (${COMMUNITY_OFFICIAL_NAME})`,
    publisher: { '@id': organizationId },
  };

  if (APPROVED_CANONICAL_URL) {
    webPageNode.url = APPROVED_CANONICAL_URL;
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: 'Clockout',
        url: CLOCKOUT_WEBSITE_URL,
        email: CLOCKOUT_CONTACT_EMAIL,
        founder: { '@id': founderId },
        areaServed: [
          'Roscoe, Illinois',
          'Rockford, Illinois',
          'Rockton, Illinois',
          'Loves Park, Illinois',
          'Machesney Park, Illinois',
          'South Beloit, Illinois',
          'Winnebago County, Illinois',
        ],
      },
      {
        '@type': 'Person',
        '@id': founderId,
        name: 'Donovin Sims',
        jobTitle: 'Founder',
        worksFor: { '@id': organizationId },
        homeLocation: {
          '@type': 'Place',
          name: 'Roscoe, Illinois',
        },
      },
      webPageNode,
    ],
  };
}

export default function HomePage() {
  const jsonLd = buildStructuredData();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--bg-ink)] focus:px-4 focus:py-2.5 focus:text-[0.875rem] focus:font-medium focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-[var(--action-primary)]"
      >
        Skip to main content
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <PageViewTracker />

      <Header />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HeroSection />
        <TopicsSection />
        <OnboardingSection />
        <AudienceSection />
        <FaqSection />
        <FinalCtaSection />
      </main>

      <Footer />

      <StickyMobileCta />
    </>
  );
}
