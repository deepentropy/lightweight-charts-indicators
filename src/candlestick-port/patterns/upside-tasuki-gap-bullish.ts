/**
 * Port of "Upside Tasuki Gap - Bullish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import type { PatternDef } from '../pattern-runner';

export const upsideTasukiGapBullish: PatternDef = {
  name: 'Upside Tasuki Gap - Bullish',
  shortName: 'Upside Tasuki Gap - Bull',
  direction: 'bullish',
  labelText: 'UTG',
  candles: 3,
  needsTrend: true,
  tooltip:
    'Upside Tasuki Gap\nContinuation in a rising trend: a green candle, a second green candle that gaps up, then a red candle that opens inside the second body and closes inside the gap without filling it.',
  // if C_LongBody[2] and C_SmallBody[1] and C_UpTrend and C_WhiteBody[2]
  //    and C_BodyLo[1] > C_BodyHi[2] and C_WhiteBody[1] and C_BlackBody
  //    and C_BodyLo >= C_BodyHi[2] and C_BodyLo <= C_BodyLo[1]
  detect: (c, t) =>
    c.longBody
      .offset(2)
      .and(c.smallBody.offset(1))
      .and(t.upTrend)
      .and(c.whiteBody.offset(2))
      .and(c.bodyLo.offset(1).gt(c.bodyHi.offset(2)))
      .and(c.whiteBody.offset(1))
      .and(c.blackBody)
      .and(c.bodyLo.gte(c.bodyHi.offset(2)))
      .and(c.bodyLo.lte(c.bodyLo.offset(1))),
};
