import { AudienceSection } from '@/components/AudienceSection';
import { FaqSection } from '@/components/FaqSection';
import { FieldGuideInteractiveFlow } from '@/components/FieldGuideInteractiveFlow';
import { FinalCtaSection } from '@/components/FinalCtaSection';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { MembershipValueSection } from '@/components/MembershipValueSection';
import { PageViewTracker } from '@/components/PageViewTracker';
import { StickyMobileCta } from '@/components/StickyMobileCta';
import { buildStructuredData } from '@/lib/seo';

export default function HomePage() {
  const jsonLd = buildStructuredData();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--surface-inverse)] focus:px-4 focus:py-2.5 focus:text-[0.875rem] focus:font-medium focus:text-[var(--text-on-inverse)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--focus-ring)]"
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
        <FieldGuideInteractiveFlow />
        <MembershipValueSection />
        <AudienceSection />
        <FaqSection />
        <FinalCtaSection />
      </main>

      <Footer />

      <StickyMobileCta />
    </>
  );
}
