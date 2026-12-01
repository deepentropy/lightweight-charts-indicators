/**
 * Port of "Abandoned Baby - Bullish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import { high, low } from 'oakscriptjs/script';
import type { PatternDef } from '../pattern-runner';

export const abandonedBabyBullish: PatternDef = {
  name: 'Abandoned Baby - Bullish',
  shortName: 'Abandoned Baby - Bull',
  direction: 'bullish',
  labelText: 'AB',
  candles: 3,
  needsTrend: true,
  tooltip:
    'Abandoned Baby\nAfter a fall, a long red candle, then a doji that gaps below it, then a green candle that gaps above the doji. The isolated doji marks a possible bottom.',
  // C_DownTrend[2] and C_BlackBody[2] and C_IsDojiBody[1] and low[2] > high[1]
  // and C_WhiteBody and high[1] < low
  detect: (c, t) =>
    t.downTrend
      .offset(2)
      .and(c.blackBody.offset(2))
      .and(c.isDojiBody.offset(1))
      .and(low.offset(2).gt(high.offset(1)))
      .and(c.whiteBody)
      .and(high.offset(1).lt(low)),
};
