/**
 * Port of "Rising Window - Bullish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import { high, low } from 'oakscriptjs/script';
import type { PatternDef } from '../pattern-runner';

export const risingWindowBullish: PatternDef = {
  name: 'Rising Window - Bullish',
  shortName: 'Rising Window - Bull',
  direction: 'bullish',
  labelText: 'RW',
  candles: 2,
  needsTrend: true,
  tooltip:
    'Rising Window\nContinuation in a rising trend: a candle whose low stays above the high of the previous one, leaving a gap (window) that often acts as support.',
  // if C_UpTrend[1] and (C_Range!=0 and C_Range[1]!=0) and low > high[1]
  detect: (c, t) =>
    t.upTrend
      .offset(1)
      .and(c.range.neq(0))
      .and(c.range.offset(1).neq(0))
      .and(low.gt(high.offset(1))),
};
