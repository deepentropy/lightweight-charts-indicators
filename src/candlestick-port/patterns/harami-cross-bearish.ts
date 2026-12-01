/**
 * Port of "Harami Cross - Bearish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import { high, low } from 'oakscriptjs/script';
import type { PatternDef } from '../pattern-runner';

export const haramiCrossBearish: PatternDef = {
  name: 'Harami Cross - Bearish',
  shortName: 'Harami Cross - Bear',
  direction: 'bearish',
  labelText: 'HC',
  candles: 2,
  needsTrend: true,
  tooltip:
    'Harami Cross\nA bearish Harami whose second candle is a doji, inside the body of the previous long green candle, in a rising trend.',
  // C_LongBody[1] and C_WhiteBody[1] and C_UpTrend[1] and C_IsDojiBody
  // and high <= C_BodyHi[1] and low >= C_BodyLo[1]
  detect: (c, t) =>
    c.longBody
      .offset(1)
      .and(c.whiteBody.offset(1))
      .and(t.upTrend.offset(1))
      .and(c.isDojiBody)
      .and(high.lte(c.bodyHi.offset(1)))
      .and(low.gte(c.bodyLo.offset(1))),
};
