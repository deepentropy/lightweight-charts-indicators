/**
 * Port of "Shooting Star - Bearish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import { hl2 } from 'oakscriptjs/script';
import { C_FACTOR } from '../candle-props';
import type { PatternDef } from '../pattern-runner';

export const shootingStarBearish: PatternDef = {
  name: 'Shooting Star - Bearish',
  shortName: 'Shooting Star - Bear',
  direction: 'bearish',
  labelText: 'SS',
  candles: 1,
  needsTrend: true,
  tooltip:
    'Shooting Star\nIn a rising trend, a small body at the bottom of the range with a long upper shadow and little or no lower shadow. A possible bearish reversal.',
  // if C_SmallBody and C_Body > 0 and C_BodyHi < hl2 and C_UpShadow >= C_Factor * C_Body and not C_HasDnShadow
  //   if C_UpTrend
  detect: (c, t) =>
    c.smallBody
      .and(c.body.gt(0))
      .and(c.bodyHi.lt(hl2))
      .and(c.upShadow.gte(c.body.mul(C_FACTOR)))
      .and(c.hasDnShadow.not())
      .and(t.upTrend),
};
