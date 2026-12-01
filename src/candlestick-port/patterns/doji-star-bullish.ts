/**
 * Port of "Doji Star - Bullish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import type { PatternDef } from '../pattern-runner';

export const dojiStarBullish: PatternDef = {
  name: 'Doji Star - Bullish',
  shortName: 'Doji Star - Bull',
  direction: 'bullish',
  labelText: 'DS',
  candles: 2,
  needsTrend: true,
  tooltip:
    'Doji Star\nIn a falling trend, a long red candle followed by a doji that gaps below its body. Sellers are losing momentum: a possible bullish reversal.',
  // if C_DownTrend and C_BlackBody[1] and C_LongBody[1] and C_IsDojiBody
  //    and C_BodyHi < C_BodyLo[1]
  detect: (c, t) =>
    t.downTrend
      .and(c.blackBody.offset(1))
      .and(c.longBody.offset(1))
      .and(c.isDojiBody)
      .and(c.bodyHi.lt(c.bodyLo.offset(1))),
};
