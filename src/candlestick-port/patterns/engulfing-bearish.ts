/**
 * Port of "Engulfing - Bearish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import { close, open } from 'oakscriptjs/script';
import type { PatternDef } from '../pattern-runner';

export const engulfingBearish: PatternDef = {
  name: 'Engulfing - Bearish',
  shortName: 'Engulfing - Bear',
  direction: 'bearish',
  labelText: 'BE',
  candles: 2,
  needsTrend: true,
  tooltip:
    'Engulfing\nIn a rising trend, a red candle whose body covers the whole body of the previous green candle. A possible bearish reversal.',
  // C_UpTrend and C_BlackBody and C_LongBody and C_WhiteBody[1] and C_SmallBody[1]
  // and close <= open[1] and open >= close[1] and (close < open[1] or open > close[1])
  detect: (c, t) =>
    t.upTrend
      .and(c.blackBody)
      .and(c.longBody)
      .and(c.whiteBody.offset(1))
      .and(c.smallBody.offset(1))
      .and(close.lte(open.offset(1)))
      .and(open.gte(close.offset(1)))
      .and(close.lt(open.offset(1)).or(open.gt(close.offset(1)))),
};
