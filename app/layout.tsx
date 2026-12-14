import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter_Tight } from 'next/font/google';
import {
  APPROVED_CANONICAL_URL,
  IS_INDEXING_ENABLED,
} from '@/lib/community-config';
import { SEO_COPY } from '@/lib/landing-copy';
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

const PAGE_TITLE = SEO_COPY.pageTitle;
const META_DESCRIPTION = SEO_COPY.metaDescription;
const OG_TITLE = SEO_COPY.ogTitle;
const OG_DESCRIPTION = SEO_COPY.ogDescription;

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
