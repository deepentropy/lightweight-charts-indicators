/**
 * Port of "Marubozu Black - Bearish.pine" (no trend detection input).
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import type { PatternDef } from '../pattern-runner';

const C_MARUBOZU_SHADOW_PERCENT_BEARISH = 5.0;

export const marubozuBlackBearish: PatternDef = {
  name: 'Marubozu Black - Bearish',
  shortName: 'Marubozu Black - Bear',
  direction: 'bearish',
  labelText: 'MB',
  candles: 1,
  needsTrend: false,
  tooltip:
    'Marubozu Black\nA long red candle with little or no shadow: it opens at the high and closes at the low. Sellers held control for the whole session.',
  // C_MarubozuBlackBearish = C_BlackBody and C_LongBody
  //   and C_UpShadow <= C_MarubozuShadowPercentBearish/100*C_Body
  //   and C_DnShadow <= C_MarubozuShadowPercentBearish/100*C_Body
  //   and C_BlackBody
  // (the original repeats C_BlackBody; the duplicate is redundant and dropped)
  detect: (c) =>
    c.blackBody
      .and(c.longBody)
      .and(c.upShadow.lte(c.body.mul(C_MARUBOZU_SHADOW_PERCENT_BEARISH / 100)))
      .and(c.dnShadow.lte(c.body.mul(C_MARUBOZU_SHADOW_PERCENT_BEARISH / 100))),
};
