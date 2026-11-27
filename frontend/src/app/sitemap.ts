import type { MetadataRoute } from 'next';
import { SITE } from '@/config/site';

const PATHS = ['', '/courses', '/read/books', '/programme', '/inner-circle', '/webinar', '/gallery', '/privacy', '/terms', '/refund', '/risk-disclosure'];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: `${SITE.url}${path}` }));
}
