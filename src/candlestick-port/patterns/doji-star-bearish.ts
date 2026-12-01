/**
 * Port of "Doji Star - Bearish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import type { PatternDef } from '../pattern-runner';

export const dojiStarBearish: PatternDef = {
  name: 'Doji Star - Bearish',
  shortName: 'Doji Star - Bear',
  direction: 'bearish',
  labelText: 'DS',
  candles: 2,
  needsTrend: true,
  tooltip:
    'Doji Star\nIn a rising trend, a long green candle followed by a doji that gaps above its body. Buyers are losing momentum: a possible bearish reversal.',
  // if C_UpTrend and C_WhiteBody[1] and C_LongBody[1] and C_IsDojiBody
  //    and C_BodyLo > C_BodyHi[1]
  detect: (c, t) =>
    t.upTrend
      .and(c.whiteBody.offset(1))
      .and(c.longBody.offset(1))
      .and(c.isDojiBody)
      .and(c.bodyLo.gt(c.bodyHi.offset(1))),
};
