/**
 * Port of "Long Lower Shadow - Bullish.pine" (no trend detection input).
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import type { PatternDef } from '../pattern-runner';

const C_LONG_LOWER_SHADOW_PERCENT = 75.0;

export const longLowerShadowBullish: PatternDef = {
  name: 'Long Lower Shadow - Bullish',
  shortName: 'Long Lower Shadow - Bull',
  direction: 'bullish',
  labelText: 'LLS',
  candles: 1,
  needsTrend: false,
  tooltip:
    'Long Lower Shadow\nA candle whose lower shadow is much longer than its body: sellers led early in the session, then buyers recovered most of the move. A bullish sign.',
  // C_LongLowerShadowBullish = C_DnShadow > C_Range/100*C_LongLowerShadowPercent
  detect: (c) => c.dnShadow.gt(c.range.div(100).mul(C_LONG_LOWER_SHADOW_PERCENT)),
};
