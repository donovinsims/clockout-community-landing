'use client';

import { useEffect } from 'react';
import { extractAllowedUtms } from '@/lib/community-config';
import { trackPageView } from '@/lib/analytics';

export function PageViewTracker() {
  useEffect(() => {
    try {
      const utms = extractAllowedUtms(window.location.search);
      trackPageView(utms);
    } catch {
      // Inactive by default; ignore any tracking error.
    }
  }, []);

  return null;
}
