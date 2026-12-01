/**
 * Port of "Tri-Star - Bearish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import type { PatternDef } from '../pattern-runner';

export const triStarBearish: PatternDef = {
  name: 'Tri-Star - Bearish',
  shortName: 'Tri-Star - Bear',
  direction: 'bearish',
  labelText: '3S',
  candles: 3,
  needsTrend: true,
  tooltip:
    'Tri-Star\nThree dojis in a row at the top of a rising trend, the middle one above the other two. A rare sign of a possible top.',
  // C_3Dojis = C_Doji[2] and C_Doji[1] and C_Doji
  // C_BodyGapUp = C_BodyHi[1] < C_BodyLo
  // C_BodyGapDn = C_BodyLo[1] > C_BodyHi
  // C_TriStarBearish = C_3Dojis and C_UpTrend[2] and C_BodyGapUp[1] and C_BodyGapDn
  detect: (c, t) => {
    const bodyGapUp = c.bodyHi.offset(1).lt(c.bodyLo);
    const bodyGapDn = c.bodyLo.offset(1).gt(c.bodyHi);
    return c.doji
      .offset(2)
      .and(c.doji.offset(1))
      .and(c.doji)
      .and(t.upTrend.offset(2))
      .and(bodyGapUp.offset(1))
      .and(bodyGapDn);
  },
};
