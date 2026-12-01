/**
 * Port of "Marubozu White - Bullish.pine" (no trend detection input).
 *
 * Reference: Steve Nison, Japanese Candlestick Charting Techniques (1991).
 */
import type { PatternDef } from '../pattern-runner';

const C_MARUBOZU_SHADOW_PERCENT_WHITE = 5.0;

export const marubozuWhiteBullish: PatternDef = {
  name: 'Marubozu White - Bullish',
  shortName: 'Marubozu White - Bull',
  direction: 'bullish',
  labelText: 'MW',
  candles: 1,
  needsTrend: false,
  tooltip:
    'Marubozu White\nA long green candle with little or no shadow: it opens at the low and closes at the high. Buyers held control for the whole session.',
  // C_MarubozuWhiteBullish = C_WhiteBody and C_LongBody
  //   and C_UpShadow <= C_MarubozuShadowPercentWhite/100*C_Body
  //   and C_DnShadow <= C_MarubozuShadowPercentWhite/100*C_Body
  //   and C_WhiteBody
  // (the original repeats C_WhiteBody; the duplicate is redundant and dropped)
  detect: (c) =>
    c.whiteBody
      .and(c.longBody)
      .and(c.upShadow.lte(c.body.mul(C_MARUBOZU_SHADOW_PERCENT_WHITE / 100)))
      .and(c.dnShadow.lte(c.body.mul(C_MARUBOZU_SHADOW_PERCENT_WHITE / 100))),
};
