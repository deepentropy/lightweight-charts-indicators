/**
 * Port of "Hammer - Bullish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import { hl2 } from 'oakscriptjs/script';
import { C_FACTOR } from '../candle-props';
import type { PatternDef } from '../pattern-runner';

export const hammerBullish: PatternDef = {
  name: 'Hammer - Bullish',
  shortName: 'Hammer - Bull',
  direction: 'bullish',
  labelText: 'H',
  candles: 1,
  needsTrend: true,
  tooltip:
    'Hammer\nIn a falling trend, a small body at the top of the range, a lower shadow at least twice the body and little or no upper shadow. A possible bullish reversal.',
  // if C_SmallBody and C_Body > 0 and C_BodyLo > hl2 and C_DnShadow >= C_Factor * C_Body and not C_HasUpShadow
  //   if C_DownTrend
  detect: (c, t) =>
    c.smallBody
      .and(c.body.gt(0))
      .and(c.bodyLo.gt(hl2))
      .and(c.dnShadow.gte(c.body.mul(C_FACTOR)))
      .and(c.hasUpShadow.not())
      .and(t.downTrend),
};
