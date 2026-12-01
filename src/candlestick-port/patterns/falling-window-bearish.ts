/**
 * Port of "Falling Window - Bearish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import { high, low } from 'oakscriptjs/script';
import type { PatternDef } from '../pattern-runner';

export const fallingWindowBearish: PatternDef = {
  name: 'Falling Window - Bearish',
  shortName: 'Falling Window - Bear',
  direction: 'bearish',
  labelText: 'FW',
  candles: 2,
  needsTrend: true,
  tooltip:
    'Falling Window\nContinuation in a falling trend: a candle whose high stays below the low of the previous one, leaving a gap (window) that often acts as resistance.',
  // C_DownTrend[1] and (C_Range!=0 and C_Range[1]!=0) and high < low[1]
  detect: (c, t) =>
    t.downTrend
      .offset(1)
      .and(c.range.neq(0).and(c.range.offset(1).neq(0)))
      .and(high.lt(low.offset(1))),
};
