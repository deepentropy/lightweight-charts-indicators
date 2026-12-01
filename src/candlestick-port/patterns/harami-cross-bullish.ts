/**
 * Port of "Harami Cross - Bullish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import { high, low } from 'oakscriptjs/script';
import type { PatternDef } from '../pattern-runner';

export const haramiCrossBullish: PatternDef = {
  name: 'Harami Cross - Bullish',
  shortName: 'Harami Cross - Bull',
  direction: 'bullish',
  labelText: 'HC',
  candles: 2,
  needsTrend: true,
  tooltip:
    'Harami Cross\nA bullish Harami whose second candle is a doji, inside the body of the previous long red candle, in a falling trend.',
  // C_LongBody[1] and C_BlackBody[1] and C_DownTrend[1] and C_IsDojiBody
  // and high <= C_BodyHi[1] and low >= C_BodyLo[1]
  detect: (c, t) =>
    c.longBody
      .offset(1)
      .and(c.blackBody.offset(1))
      .and(t.downTrend.offset(1))
      .and(c.isDojiBody)
      .and(high.lte(c.bodyHi.offset(1)))
      .and(low.gte(c.bodyLo.offset(1))),
};
