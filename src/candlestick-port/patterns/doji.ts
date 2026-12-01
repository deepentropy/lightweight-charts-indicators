/**
 * Port of "Doji.pine" (neutral, no trend detection input).
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import type { PatternDef } from '../pattern-runner';

export const doji: PatternDef = {
  name: 'Doji',
  shortName: 'Doji',
  direction: 'neutral',
  labelText: 'D',
  candles: 1,
  needsTrend: false,
  tooltip:
    'Doji\nOpen and close are equal or almost equal, so the body is a thin line; the shadows can have any length. It shows indecision between buyers and sellers.',
  // C_Doji and not C_DragonflyDoji and not C_GravestoneDojiOne
  // C_DragonflyDoji = C_IsDojiBody and C_UpShadow <= C_Body
  // C_GravestoneDojiOne = C_IsDojiBody and C_DnShadow <= C_Body
  detect: (c) => {
    const dragonfly = c.isDojiBody.and(c.upShadow.lte(c.body));
    const gravestone = c.isDojiBody.and(c.dnShadow.lte(c.body));
    return c.doji.and(dragonfly.not()).and(gravestone.not());
  },
};
