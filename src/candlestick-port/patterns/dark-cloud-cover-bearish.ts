/**
 * Port of "Dark Cloud Cover - Bearish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import { close, open, high } from 'oakscriptjs/script';
import type { PatternDef } from '../pattern-runner';

export const darkCloudCoverBearish: PatternDef = {
  name: 'Dark Cloud Cover - Bearish',
  shortName: 'Dark Cloud Cover - Bear',
  direction: 'bearish',
  labelText: 'DCC',
  candles: 2,
  needsTrend: true,
  tooltip:
    'Dark Cloud Cover\nTwo candles in a rising trend: a long green candle, then a red candle that opens above its close and closes below the middle of its body. A possible bearish reversal.',
  // if (C_UpTrend[1] and C_WhiteBody[1] and C_LongBody[1]) and
  //    (C_BlackBody and open >= high[1] and close < C_BodyMiddle[1] and close > open[1])
  detect: (c, t) =>
    t.upTrend
      .offset(1)
      .and(c.whiteBody.offset(1))
      .and(c.longBody.offset(1))
      .and(c.blackBody)
      .and(open.gte(high.offset(1)))
      .and(close.lt(c.bodyMiddle.offset(1)))
      .and(close.gt(open.offset(1))),
};
