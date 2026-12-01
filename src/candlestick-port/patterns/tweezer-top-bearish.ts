/**
 * Port of "Tweezer Top - Bearish.pine".
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import { high, math, Series } from 'oakscriptjs/script';
import type { PatternDef } from '../pattern-runner';

export const tweezerTopBearish: PatternDef = {
  name: 'Tweezer Top - Bearish',
  shortName: 'Tweezer Top - Bear',
  direction: 'bearish',
  labelText: 'TT',
  candles: 2,
  needsTrend: true,
  tooltip:
    'Tweezer Top\nTwo candles in a rising trend with the same or almost the same high, a green one then a red one. The repeated high suggests resistance: a possible bearish reversal.',
  // if C_UpTrend[1] and (not C_IsDojiBody or (C_HasUpShadow and C_HasDnShadow))
  //    and math.abs(high-high[1]) <= C_BodyAvg*0.05 and C_WhiteBody[1] and C_BlackBody and C_LongBody[1]
  detect: (c, t) =>
    t.upTrend
      .offset(1)
      .and(c.isDojiBody.not().or(c.hasUpShadow.and(c.hasDnShadow)))
      .and((math.abs(high.sub(high.offset(1))) as Series).lte(c.bodyAvg.mul(0.05)))
      .and(c.whiteBody.offset(1))
      .and(c.blackBody)
      .and(c.longBody.offset(1)),
};
