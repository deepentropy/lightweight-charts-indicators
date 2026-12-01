/**
 * Port of "Engulfing - Bullish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import { close, open } from 'oakscriptjs/script';
import type { PatternDef } from '../pattern-runner';

export const engulfingBullish: PatternDef = {
  name: 'Engulfing - Bullish',
  shortName: 'Engulfing - Bull',
  direction: 'bullish',
  labelText: 'BE',
  candles: 2,
  needsTrend: true,
  tooltip:
    'Engulfing\nIn a falling trend, a green candle whose body covers the whole body of the previous red candle. A possible bullish reversal.',
  // C_DownTrend and C_WhiteBody and C_LongBody and C_BlackBody[1] and C_SmallBody[1]
  // and close >= open[1] and open <= close[1] and (close > open[1] or open < close[1])
  detect: (c, t) =>
    t.downTrend
      .and(c.whiteBody)
      .and(c.longBody)
      .and(c.blackBody.offset(1))
      .and(c.smallBody.offset(1))
      .and(close.gte(open.offset(1)))
      .and(open.lte(close.offset(1)))
      .and(close.gt(open.offset(1)).or(open.lt(close.offset(1)))),
};
