// Social links. Nothing is built in: each comes from the environment or from Admin -> Social Links.
import { SITE } from '@/config/site';

export const DEFAULT_LINKS = {
  telegram: SITE.telegram,
  youtube: (process.env.NEXT_PUBLIC_YOUTUBE_URL || '').trim(),
  twitter: (process.env.NEXT_PUBLIC_TWITTER_URL || '').trim(),
  facebook: '',
  discord: '',
  instagram: (process.env.NEXT_PUBLIC_INSTAGRAM_URL || '').trim(),
  tradingview: '',
};
