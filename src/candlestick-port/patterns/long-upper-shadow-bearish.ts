/**
 * Port of "Long Upper Shadow - Bearish.pine" (no trend detection input).
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import type { PatternDef } from '../pattern-runner';

const C_LONG_SHADOW_PERCENT = 75.0;

export const longUpperShadowBearish: PatternDef = {
  name: 'Long Upper Shadow - Bearish',
  shortName: 'Long Upper Shadow - Bear',
  direction: 'bearish',
  labelText: 'LUS',
  candles: 1,
  needsTrend: false,
  tooltip:
    'Long Upper Shadow\nA candle whose upper shadow is much longer than its body: buyers led early in the session, then sellers took back most of the move. A bearish sign.',
  // C_LongUpperShadowBearish = C_UpShadow > C_Range/100*C_LongShadowPercent
  detect: (c) => c.upShadow.gt(c.range.div(100).mul(C_LONG_SHADOW_PERCENT)),
};
