/**
 * Port of "Abandoned Baby - Bearish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import { high, low } from 'oakscriptjs/script';
import type { PatternDef } from '../pattern-runner';

export const abandonedBabyBearish: PatternDef = {
  name: 'Abandoned Baby - Bearish',
  shortName: 'Abandoned Baby - Bear',
  direction: 'bearish',
  labelText: 'AB',
  candles: 3,
  needsTrend: true,
  tooltip:
    'Abandoned Baby\nAfter a rise, a long green candle, then a doji that gaps above it, then a red candle that gaps below the doji. The isolated doji marks a possible top.',
  // C_UpTrend[2] and C_WhiteBody[2] and C_IsDojiBody[1] and high[2] < low[1]
  // and C_BlackBody and low[1] > high
  detect: (c, t) =>
    t.upTrend
      .offset(2)
      .and(c.whiteBody.offset(2))
      .and(c.isDojiBody.offset(1))
      .and(high.offset(2).lt(low.offset(1)))
      .and(c.blackBody)
      .and(low.offset(1).gt(high)),
};
