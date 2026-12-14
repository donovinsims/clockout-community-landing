import type { MetadataRoute } from 'next';
import { IS_INDEXING_ENABLED } from '@/lib/community-config';

export default function robots(): MetadataRoute.Robots {
  if (IS_INDEXING_ENABLED) {
    return {
      rules: {
        userAgent: '*',
        allow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      disallow: '/',
    },
  };
}
