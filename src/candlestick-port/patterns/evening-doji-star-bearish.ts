/**
 * Port of "Evening Doji Star - Bearish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import type { PatternDef } from '../pattern-runner';

export const eveningDojiStarBearish: PatternDef = {
  name: 'Evening Doji Star - Bearish',
  shortName: 'Evening Doji Star - Bear',
  direction: 'bearish',
  labelText: 'EDS',
  candles: 3,
  needsTrend: true,
  tooltip:
    'Evening Doji Star\nAn Evening Star whose middle candle is a doji: a long green candle, a doji that gaps up, then a long red candle that closes well into the first body.',
  // if C_LongBody[2] and C_IsDojiBody[1] and C_LongBody and C_UpTrend and C_WhiteBody[2]
  //    and C_BodyLo[1] > C_BodyHi[2] and C_BlackBody and C_BodyLo <= C_BodyMiddle[2]
  //    and C_BodyLo > C_BodyLo[2] and C_BodyLo[1] > C_BodyHi
  detect: (c, t) =>
    c.longBody
      .offset(2)
      .and(c.isDojiBody.offset(1))
      .and(c.longBody)
      .and(t.upTrend)
      .and(c.whiteBody.offset(2))
      .and(c.bodyLo.offset(1).gt(c.bodyHi.offset(2)))
      .and(c.blackBody)
      .and(c.bodyLo.lte(c.bodyMiddle.offset(2)))
      .and(c.bodyLo.gt(c.bodyLo.offset(2)))
      .and(c.bodyLo.offset(1).gt(c.bodyHi)),
};
