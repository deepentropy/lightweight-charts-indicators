/**
 * Port of "Downside Tasuki Gap - Bearish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import type { PatternDef } from '../pattern-runner';

export const downsideTasukiGapBearish: PatternDef = {
  name: 'Downside Tasuki Gap - Bearish',
  shortName: 'Downside Tasuki Gap - Bear',
  direction: 'bearish',
  labelText: 'DTG',
  candles: 3,
  needsTrend: true,
  tooltip:
    'Downside Tasuki Gap\nContinuation in a falling trend: a red candle, a second red candle that gaps down, then a green candle that opens inside the second body and closes inside the gap without filling it.',
  // if C_LongBody[2] and C_SmallBody[1] and C_DownTrend and C_BlackBody[2]
  //    and C_BodyHi[1] < C_BodyLo[2] and C_BlackBody[1] and C_WhiteBody
  //    and C_BodyHi <= C_BodyLo[2] and C_BodyHi >= C_BodyHi[1]
  detect: (c, t) =>
    c.longBody
      .offset(2)
      .and(c.smallBody.offset(1))
      .and(t.downTrend)
      .and(c.blackBody.offset(2))
      .and(c.bodyHi.offset(1).lt(c.bodyLo.offset(2)))
      .and(c.blackBody.offset(1))
      .and(c.whiteBody)
      .and(c.bodyHi.lte(c.bodyLo.offset(2)))
      .and(c.bodyHi.gte(c.bodyHi.offset(1))),
};
