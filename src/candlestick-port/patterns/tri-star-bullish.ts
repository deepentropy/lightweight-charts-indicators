/**
 * Port of "Tri-Star - Bullish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import type { PatternDef } from '../pattern-runner';

export const triStarBullish: PatternDef = {
  name: 'Tri-Star - Bullish',
  shortName: 'Tri-Star - Bull',
  direction: 'bullish',
  labelText: '3S',
  candles: 3,
  needsTrend: true,
  tooltip:
    'Tri-Star\nThree dojis in a row at the bottom of a falling trend, the middle one below the other two. A rare sign of a possible bottom.',
  // C_3DojisBullish = C_Doji[2] and C_Doji[1] and C_Doji
  // C_BodyGapUpBullish = C_BodyHi[1] < C_BodyLo
  // C_BodyGapDnBullish = C_BodyLo[1] > C_BodyHi
  // C_TriStarBullish = C_3DojisBullish and C_DownTrend[2] and C_BodyGapDnBullish[1] and C_BodyGapUpBullish
  detect: (c, t) => {
    const bodyGapUp = c.bodyHi.offset(1).lt(c.bodyLo);
    const bodyGapDn = c.bodyLo.offset(1).gt(c.bodyHi);
    return c.doji
      .offset(2)
      .and(c.doji.offset(1))
      .and(c.doji)
      .and(t.downTrend.offset(2))
      .and(bodyGapDn.offset(1))
      .and(bodyGapUp);
  },
};
