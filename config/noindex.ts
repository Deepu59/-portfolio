import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';

export const noindexMetadata: Metadata = {
  alternates: {
    canonical: siteConfig.url,
  },
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    nosnippet: true,
  },
};
