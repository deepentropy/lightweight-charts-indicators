/**
 * Port of "Piercing - Bullish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import { close, open, low } from 'oakscriptjs/script';
import type { PatternDef } from '../pattern-runner';

export const piercingBullish: PatternDef = {
  name: 'Piercing - Bullish',
  shortName: 'Piercing - Bull',
  direction: 'bullish',
  labelText: 'P',
  candles: 2,
  needsTrend: true,
  tooltip:
    'Piercing\nTwo candles in a falling trend: a long red candle, then a green candle that opens below its close and closes above the middle of its body. A possible bullish reversal.',
  // if (C_DownTrend[1] and C_BlackBody[1] and C_LongBody[1])
  //   and (C_WhiteBody and open <= low[1] and close > C_BodyMiddle[1] and close < open[1])
  detect: (c, t) =>
    t.downTrend
      .offset(1)
      .and(c.blackBody.offset(1))
      .and(c.longBody.offset(1))
      .and(c.whiteBody)
      .and(open.lte(low.offset(1)))
      .and(close.gt(c.bodyMiddle.offset(1)))
      .and(close.lt(open.offset(1))),
};
