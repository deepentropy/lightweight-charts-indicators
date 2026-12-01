/**
 * Port of "Dragonfly Doji - Bullish.pine" (no trend detection input).
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import type { PatternDef } from '../pattern-runner';

export const dragonflyDojiBullish: PatternDef = {
  name: 'Dragonfly Doji - Bullish',
  shortName: 'Dragonfly Doji - Bull',
  direction: 'bullish',
  labelText: 'DD',
  candles: 1,
  needsTrend: false,
  tooltip:
    'Dragonfly Doji\nA doji with its open and close at or near the high and a long lower shadow. Sellers pushed the price down and buyers brought it back: a possible bullish reversal after a fall.',
  // C_IsDojiBody and C_UpShadow <= C_Body
  detect: (c) => c.isDojiBody.and(c.upShadow.lte(c.body)),
};
