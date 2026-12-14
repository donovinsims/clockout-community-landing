import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter_Tight } from 'next/font/google';
import {
  APPROVED_CANONICAL_URL,
  IS_INDEXING_ENABLED,
} from '@/lib/community-config';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-serif',
  display: 'swap',
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

function resolveMetadataBase(): URL | undefined {
  const candidate = APPROVED_CANONICAL_URL || process.env.APP_URL;
  if (!candidate) return undefined;
  try {
    return new URL(candidate);
  } catch {
    return undefined;
  }
}

const PAGE_TITLE = 'AI for Rockford & Stateline Businesses | Clockout';
const META_DESCRIPTION =
  "Learn practical ways to use AI in your business. Join Clockout's free online community for local business owners in Rockford, Roscoe, and the Stateline.";
const OG_TITLE = 'AI for Stateline Business Owners | Clockout';
const OG_DESCRIPTION =
  'A free online community helping local business owners learn practical ways to use AI, improve everyday work, and identify opportunities in their businesses.';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  metadataBase: resolveMetadataBase(),
  title: PAGE_TITLE,
  description: META_DESCRIPTION,
  alternates: APPROVED_CANONICAL_URL
    ? { canonical: APPROVED_CANONICAL_URL }
    : undefined,
  robots: IS_INDEXING_ENABLED
    ? {
        index: true,
        follow: true,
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
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    type: 'website',
    siteName: 'Clockout',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: OG_TITLE,
    description: OG_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${interTight.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        {children}
      </body>
    </html>
  );
}
