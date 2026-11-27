// Fixed reference data from the design source. It was NOT re-checked while building.
// Verify against the central banks before launch, then update monthly. Past events hide themselves.
export const RATES_AS_OF = '25 Nov 2026';

export const RATES: Record<string, { bank: string; r: number; t: string; last: string }> = {AUD:{bank:'RBA',r:4.85,t:'4.85%',last:'raised 3 Nov 2026'}, GBP:{bank:'BoE',r:4,t:'4.00%',last:'raised 5 Nov 2026'}, USD:{bank:'Fed',r:3.875,t:'3.75–4.00%',last:'raised 16 Sep 2026'}, NZD:{bank:'RBNZ',r:2.75,t:'2.75%',last:'raised 2 Sep 2026'}, EUR:{bank:'ECB',r:2.5,t:'2.50%',last:'deposit rate, raised 10 Sep 2026'}, CAD:{bank:'BoC',r:2.5,t:'2.50%',last:'raised 28 Oct 2026'}, JPY:{bank:'BoJ',r:1.25,t:'1.25%',last:'raised 18 Sep 2026'}, CHF:{bank:'SNB',r:0,t:'0.00%',last:'cut 19 Jun 2025'}};

/** [pair, % of turnover April 2025, % April 2022] (BIS Triennial Survey 2025) */
export const PAIR_SHARE: [string, number, number][] = [['EUR/USD',21.2,22.7],['USD/JPY',14.3,13.5],['USD/CNY',8.1,6.6],['GBP/USD',7.6,9.5],['USD/CAD',5.3,5.5],['AUD/USD',4.9,5.1],['USD/CHF',4.9,3.9]];

const RAW: [string, string, string, string, boolean?][] = [
  ['2026-11-26T00:00','USD','US Thanksgiving holiday','Expect thinner trading.', true],
  ['2026-12-04T13:30','USD','US jobs report','Non-farm payrolls for November.'],
  ['2026-12-08T03:30','AUD','RBA rate decision','Reserve Bank of Australia.'],
  ['2026-12-09T01:00','NZD','RBNZ rate decision','Reserve Bank of New Zealand.'],
  ['2026-12-09T14:45','CAD','Bank of Canada decision','Policy rate announcement.'],
  ['2026-12-09T19:00','USD','Federal Reserve decision','Includes economic projections.'],
  ['2026-12-10T08:30','CHF','SNB rate decision','Swiss National Bank.'],
  ['2026-12-10T13:30','USD','US consumer prices','CPI for November.'],
  ['2026-12-15T13:30','USD','US producer prices','PPI for November.'],
  ['2026-12-17T12:00','GBP','Bank of England decision','Bank Rate announcement.'],
  ['2026-12-17T13:15','EUR','ECB decision','Press conference follows.'],
  ['2026-12-18T03:00','JPY','Bank of Japan decision','Announcement time varies.'],
  ['2027-01-08T13:30','USD','US jobs report','Non-farm payrolls for December.'],
  ['2027-01-13T13:30','USD','US consumer prices','CPI for December.'],
  ['2027-01-22T03:00','JPY','Bank of Japan decision','Announcement time varies.'],
  ['2027-01-27T14:45','CAD','Bank of Canada decision','Policy rate announcement.'],
  ['2027-01-27T19:00','USD','Federal Reserve decision','Policy statement and press conference.'],
  ['2027-02-04T12:00','GBP','Bank of England decision','Bank Rate announcement.'],
  ['2027-02-04T13:15','EUR','ECB decision','Press conference follows.']
];

/** Times are UTC. */
export const EVENTS = RAW.map(([at, ccy, title, note, allDay]) => ({ at: new Date(at + 'Z'), ccy, title, note, allDay }));
