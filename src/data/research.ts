// Investment research built for Convictio. Valuation date 26 Nov 2026 (prices 24 Nov 2026)
// unless stated otherwise. Not investment advice.

export type Dcf = {
  ticker: string;
  name: string;
  sector: string;
  price: number;
  fair: number;
  low: number;
  high: number;
  wacc: number;
  tgr: number;
  tv: number; // terminal value share of EV
  beta: number;
  note: string;
};

export const dcfs: Dcf[] = [
  { ticker: 'BMRI', name: 'Bank Mandiri', sector: 'Financials', price: 3990, fair: 5899, low: 4554, high: 8426, wacc: 12.8, tgr: 3, tv: 69, beta: 1.01,
    note: 'Bank template: cash flow to equity (earnings minus equity build-up), discounted at cost of equity.' },
  { ticker: 'TLKM', name: 'Telkom Indonesia', sector: 'Infrastructure', price: 2080, fair: 2398, low: 1840, high: 3495, wacc: 12.1, tgr: 3, tv: 66, beta: 1.06,
    note: 'Capex-heavy telco: capex floored at D&A for sustainability; 27% minority interest estimated.' },
  { ticker: 'KLBF', name: 'Kalbe Farma', sector: 'Healthcare', price: 795, fair: 1092, low: 820, high: 1733, wacc: 10.4, tgr: 3, tv: 72, beta: 0.65,
    note: 'Clean data set — no adjustments required. Defensive, low-beta profile.' },
  { ticker: 'CPIN', name: 'Charoen Pokphand Indonesia', sector: 'Consumer Staples', price: 2380, fair: 3132, low: 2291, high: 5074, wacc: 10.5, tgr: 3, tv: 70, beta: 0.75,
    note: 'Clean data set — no adjustments required. Margin normalised on 3-year median.' },
  { ticker: 'ASII', name: 'Astra International', sector: 'Consumer Discretionary', price: 5450, fair: 4972, low: 3238, high: 9232, wacc: 10.1, tgr: 3, tv: 73, beta: 0.83,
    note: 'Conglomerate with 34% debt weight in WACC; 19% minority interest estimated. Fairly valued.' },
];

export const coverage = {
  total: 110,
  computable: 106,
  high: 59,
  medium: 20,
  low: 27,
  sectors: [
    { name: 'Energy', n: 22, high: 9 },
    { name: 'Basic Materials', n: 17, high: 9 },
    { name: 'Consumer Staples', n: 15, high: 12 },
    { name: 'Financials', n: 14, high: 11 },
    { name: 'Property', n: 12, high: 1 },
    { name: 'Consumer Discretionary', n: 11, high: 7 },
    { name: 'Infrastructure', n: 9, high: 5 },
    { name: 'Healthcare', n: 4, high: 3 },
    { name: 'Industrials', n: 3, high: 1 },
    { name: 'Technology', n: 3, high: 1 },
  ],
};

// BBCA case study
export const bbca = {
  price: 5800,
  baseDcf: 4887, // standalone Excel model, 26 Nov 2026
  bankDcf: 5510, // DCF after bank-template adjustments, used in the 8 Dec comparisons
  blended: 7312, // Convictio fair value: DCF 15%, DDM 15%, Graham 10%, historical P/E 30%, historical P/B 30%
  coe: 11.58,
  alpha: {
    value: 9424,
    rebuilt: 9413,
    bridge: [
      { label: 'Convictio DCF', value: 5510, kind: 'base' },
      { label: 'Cash flow = 100% of earnings', value: 1555, kind: 'delta' },
      { label: '10-year projection', value: 1095, kind: 'delta' },
      { label: 'Terminal at 13.6× P/E', value: 719, kind: 'delta' },
      { label: 'Cost of equity 10.7%', value: 616, kind: 'delta' },
      { label: 'Date & share count', value: -82, kind: 'delta' },
      { label: 'Alpha Spread DCF', value: 9413, kind: 'total' },
    ],
    rows: [
      ['Projection period', '5 years (2026–2030)', '10 years (2027–2036)'],
      ['Revenue growth', '10% fading to 4.4%', 'Flat 7.7% p.a.'],
      ['Cash flow discounted', 'Earnings minus capital retained to grow', '100% of net income'],
      ['Cost of equity', '11.58% (SBN − default spread + β 0.83 × ERP 6.69%)', '10.7% (not disclosed)'],
      ['Terminal value', 'Gordon growth, 3%', 'Exit P/E 13.6×'],
      ['Terminal share of value', '73%', '54%'],
    ],
    verdict: [
      { who: 'Convictio is more right on', what: 'cash flows — a growing bank must retain part of its earnings to fund capital; BBCA retained ~42% over 2021–2025.' },
      { who: 'Alpha Spread is more right on', what: 'the growth runway — fading to 3% from 2031 is conservative for a ~20% ROE bank.' },
      { who: 'Reconciled range', what: 'with Convictio’s cost of equity, a 10-year horizon and partial retention, BBCA lands at Rp6,144 – Rp6,781.' },
    ],
  },
  sellSide: {
    rows: [
      { src: 'BRI Danareksa Sekuritas', date: '28 Oct 2026', method: 'Gordon growth P/BV × book value', value: 8600, coe: '8.00%', g: '3.0%' },
      { src: 'Kiwoom Sekuritas', date: '12 Aug 2026', method: '70% P/BV + 30% DDM', value: 8075, coe: '10.86%', g: '6.5%' },
      { src: 'Convictio (blended)', date: '8 Dec 2026', method: 'DCF, DDM, Graham, historical P/E & P/B', value: 7312, coe: '11.58%', g: '3–5%' },
      { src: 'Convictio (DCF only)', date: '8 Dec 2026', method: 'Bank DCF (cash flow to equity)', value: 5510, coe: '11.58%', g: '3.0%' },
    ],
    stress: [
      { label: 'Convictio assumptions', value: 5510 },
      { label: 'BRI earnings forecast only', value: 5448 },
      { label: 'Kiwoom earnings forecast only', value: 5291 },
      { label: 'Kiwoom CoE & growth (10.86%, 6.5%)', value: 8416 },
      { label: 'BRI CoE & growth (8%, 3%)', value: 9734 },
    ],
    findings: [
      'Rebuilt both sell-side targets from their published inputs — Rp8,666 (BRI) and Rp8,083 (Kiwoom) — matching the reports.',
      'Earnings forecasts barely matter (≤ Rp219 impact). The gap is almost entirely the spread between cost of equity and long-term growth.',
      'BRI’s 8% cost of equity sits only 0.1 pt above the 10-year government bond yield; at Convictio’s 11.58% their own model gives Rp5,049.',
      'Fed the same engine their assumptions and it returns Rp8,000 – Rp9,600 — the model is consistent; the disagreement is in the inputs.',
    ],
  },
};
