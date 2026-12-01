/**
 * Port of "Morning Star - Bullish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import type { PatternDef } from '../pattern-runner';

export const morningStarBullish: PatternDef = {
  name: 'Morning Star - Bullish',
  shortName: 'Morning Star - Bull',
  direction: 'bullish',
  labelText: 'MS',
  candles: 3,
  needsTrend: true,
  tooltip:
    'Morning Star\nThree candles at the bottom of a falling trend: a long red candle, a small body that gaps down, then a long green candle that closes well into the first body.',
  // if C_LongBody[2] and C_SmallBody[1] and C_LongBody
  //   if C_DownTrend and C_BlackBody[2] and C_BodyHi[1] < C_BodyLo[2] and C_WhiteBody
  //      and C_BodyHi >= C_BodyMiddle[2] and C_BodyHi < C_BodyHi[2] and C_BodyHi[1] < C_BodyLo
  detect: (c, t) =>
    c.longBody
      .offset(2)
      .and(c.smallBody.offset(1))
      .and(c.longBody)
      .and(t.downTrend)
      .and(c.blackBody.offset(2))
      .and(c.bodyHi.offset(1).lt(c.bodyLo.offset(2)))
      .and(c.whiteBody)
      .and(c.bodyHi.gte(c.bodyMiddle.offset(2)))
      .and(c.bodyHi.lt(c.bodyHi.offset(2)))
      .and(c.bodyHi.offset(1).lt(c.bodyLo)),
};
