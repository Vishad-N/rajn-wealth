// One place for brand and owner details. Next.js only inlines `process.env.NEXT_PUBLIC_*` when each name is
// written out in full, so do not turn these into a loop. Empty means "not supplied": the UI hides it.
const clean = (v: string | undefined) => (v ?? '').trim();

export const SITE = {
  name: 'Rajn Wealth',
  url: clean(process.env.NEXT_PUBLIC_SITE_URL).replace(/\/$/, '') || 'http://localhost:3001',
  description:
    'Plan the exit first. A practice trade planner, market sessions, an economic calendar and risk calculators for currency traders.',
  contactEmail: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  whatsapp: clean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER).replace(/\D/g, ''),
  telegram: clean(process.env.NEXT_PUBLIC_TELEGRAM_URL),
  offerStatement: clean(process.env.NEXT_PUBLIC_OFFER_STATEMENT),
};

export const TRADER = {
  name: clean(process.env.NEXT_PUBLIC_TRADER_NAME),
  city: clean(process.env.NEXT_PUBLIC_TRADER_CITY),
  since: clean(process.env.NEXT_PUBLIC_TRADER_SINCE),
  pairs: clean(process.env.NEXT_PUBLIC_TRADER_PAIRS),
  timeframes: clean(process.env.NEXT_PUBLIC_TRADER_TIMEFRAMES),
  story: clean(process.env.NEXT_PUBLIC_TRADER_STORY),
  style: clean(process.env.NEXT_PUBLIC_TRADER_STYLE),
  holdingTime: clean(process.env.NEXT_PUBLIC_TRADER_HOLDING_TIME),
  licence: clean(process.env.NEXT_PUBLIC_TRADER_LICENCE),
  broker: clean(process.env.NEXT_PUBLIC_TRADER_BROKER),
  photo: clean(process.env.NEXT_PUBLIC_TRADER_PHOTO),
};
