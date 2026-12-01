/**
 * AG FX - Watermark
 *
 * Two tables used as a chart watermark: a title and a subtitle (1 column, 3 rows), and the symbol information
 * ("Show Symbol Info"): the date of the close of the last bar (day/month/year) above "TICKER | timeframe" (an "M" is
 * added to minute timeframes). Position, colours, sizes, alignments and cell size are inputs.
 *
 * Chart context (optional third argument of calculate): the ticker, the chart timeframe, the exchange time zone of
 * the date and the session (close time of a daily bar). Without a context the ticker is empty, the timeframe is read
 * from the bar spacing, and the close time is the bar time plus the bar interval in UTC.
 *
 * Reference: "AG FX - Watermark" by AGFXTRADING
 * Licence: none stated in the original Pine script. This file is not covered by the MIT licence of the package.
 */

import {
  time as pineTime, timeframe, barInterval, periodClose, table, resetDrawings, setDrawingBar, drawingOutputs,
  type IndicatorResult, type InputConfig, type PlotConfig, type Bar, type Table,
} from 'oakscriptjs';
import { chartTimeframe, hasCalendar } from '../anchor-period';
import { tickerOf, timezoneOf, type ChartContext } from '../chart-context';

type Size = 'tiny' | 'small' | 'normal' | 'large' | 'huge' | 'auto';
type Align = 'center' | 'left' | 'right';
type VPos = 'top' | 'middle' | 'bottom';
type HPos = 'left' | 'center' | 'right';

export interface AgFxWatermarkInputs {
  title: string;
  subtitle: string;
  symInfoCheck: boolean;
  textVPosition: VPos;
  textHPosition: HPos;
  symVPosition: VPos;
  symHPosition: HPos;
  /** Cell width in % of the chart (0 = fit the text) */
  width: number;
  /** Cell height in % of the chart (0 = fit the text) */
  height: number;
  titleColor: string;
  titleSize: Size;
  titleAlign: Align;
  subtitleColor: string;
  subtitleSize: Size;
  subtitleAlign: Align;
  symInfoColor: string;
  symInfoSize: Size;
  symInfoAlign: Align;
  bgColor: string;
}

export const defaultInputs: AgFxWatermarkInputs = {
  title: 'AG FX TRADING',
  subtitle: 'PATIENCE  |  DISCIPLINE  |  FEARLESS',
  symInfoCheck: true,
  textVPosition: 'top',
  textHPosition: 'center',
  symVPosition: 'bottom',
  symHPosition: 'center',
  width: 0,
  height: 0,
  titleColor: '#363A45',
  titleSize: 'large',
  titleAlign: 'center',
  subtitleColor: 'rgba(54, 58, 69, 0.7)',
  subtitleSize: 'normal',
  subtitleAlign: 'center',
  symInfoColor: 'rgba(54, 58, 69, 0.7)',
  symInfoSize: 'normal',
  symInfoAlign: 'center',
  bgColor: 'rgba(33, 150, 243, 0)',
};

const SIZES = ['tiny', 'small', 'normal', 'large', 'huge', 'auto'];
const ALIGNS = ['center', 'left', 'right'];
const CELL_TIP = (what: string) => `The ${what} of the cell as a % of the indicator's visual space. Optional. By default, auto-adjusts the ${what} based on the text inside${what === 'height' ? ' of' : ''} the cell. Value 0 has the same effect.`;

export const inputConfig: InputConfig[] = [
  { id: 'title', type: 'string', title: 'Tittle', defval: defaultInputs.title, group: 'text' },
  { id: 'subtitle', type: 'string', title: 'Subtitle', defval: defaultInputs.subtitle, group: 'text' },
  { id: 'symInfoCheck', type: 'bool', title: 'Show Symbol Info', defval: true, group: 'watermark position' },
  { id: 'textVPosition', type: 'string', title: 'Vertical Position', defval: 'top', options: ['top', 'middle', 'bottom'], group: 'watermark position' },
  { id: 'textHPosition', type: 'string', title: 'Horizontal Position', defval: 'center', options: ['left', 'center', 'right'], group: 'watermark position' },
  { id: 'symVPosition', type: 'string', title: 'Vertical Position', defval: 'bottom', options: ['top', 'middle', 'bottom'], group: 'symbol position' },
  { id: 'symHPosition', type: 'string', title: 'Horizontal Position', defval: 'center', options: ['left', 'center', 'right'], group: 'symbol position' },
  { id: 'width', type: 'int', title: 'Width', defval: 0, min: 0, max: 100, tooltip: CELL_TIP('width'), group: 'cell size' },
  { id: 'height', type: 'int', title: 'Height', defval: 0, min: 0, max: 100, tooltip: CELL_TIP('height'), group: 'cell size' },
  { id: 'titleColor', type: 'color', title: 'Title Color', defval: defaultInputs.titleColor, group: 'title settings' },
  { id: 'titleSize', type: 'string', title: 'Title Size', defval: 'large', options: SIZES, group: 'title settings' },
  { id: 'titleAlign', type: 'string', title: 'Title Alignment', defval: 'center', options: ALIGNS, group: 'title settings' },
  { id: 'subtitleColor', type: 'color', title: 'Subitle Color', defval: defaultInputs.subtitleColor, group: 'subtitle settings' },
  { id: 'subtitleSize', type: 'string', title: 'Subtitle Size', defval: 'normal', options: SIZES, group: 'subtitle settings' },
  { id: 'subtitleAlign', type: 'string', title: 'Subtitle Alignment', defval: 'center', options: ALIGNS, group: 'subtitle settings' },
  { id: 'symInfoColor', type: 'color', title: 'Subitle Color', defval: defaultInputs.symInfoColor, group: 'symbol settings' },
  { id: 'symInfoSize', type: 'string', title: 'Subtitle Size', defval: 'normal', options: SIZES, group: 'symbol settings' },
  { id: 'symInfoAlign', type: 'string', title: 'Subtitle Alignment', defval: 'center', options: ALIGNS, group: 'symbol settings' },
  { id: 'bgColor', type: 'color', title: 'Background', defval: defaultInputs.bgColor, group: 'background' },
];

export const plotConfig: PlotConfig[] = [];

export const metadata = {
  title: 'AG FX - Watermark',
  shortTitle: 'AG FX - Watermark',
  overlay: true,
};

/** time_close of the last bar, in ms */
function lastCloseTime(bars: Bar[], chartTf: string, chart?: ChartContext): number {
  const last = bars[bars.length - 1];
  const unit = last.time >= 1e12 ? 1 : 1000;
  const fallback = last.time * unit + barInterval(bars) * unit;
  if (!chart || !hasCalendar(chart) || chartTf === '') return fallback;
  const context = {
    timeframe: chartTf, timezone: chart.timezone, session: chart.session, regularSession: chart.regularSession,
    timeUnit: unit === 1 ? 'ms' as const : 's' as const,
  };
  const v = periodClose(last.time, chartTf, context);
  return Number.isFinite(v) ? v : fallback;
}

export function calculate(
  bars: Bar[],
  inputs: Partial<AgFxWatermarkInputs> = {},
  chart?: ChartContext,
): IndicatorResult {
  const cfg = { ...defaultInputs, ...inputs };
  const result = {
    metadata: { title: metadata.title, shorttitle: metadata.shortTitle, overlay: metadata.overlay },
    plots: {},
  };
  const n = bars.length;
  if (n === 0) return result;

  // The script makes both tables on every bar; a table made at the position of a live table deletes that table, so
  // only the two of the last bar remain (one when both positions are the same): they are made on the last bar.
  resetDrawings();
  setDrawingBar(n - 1, true, n - 1);
  const cell = (id: Table, column: number, row: number, text: string, textColor: string, size: Size, align: Align) =>
    table.cell(id, column, row, text, cfg.width, cfg.height, textColor, align, undefined, size, cfg.bgColor);

  // table.new(textVPosition + "_" + textHPosition, 1, 3): title and subtitle
  const textWatermark = table.new(`${cfg.textVPosition}_${cfg.textHPosition}`, 1, 3);
  cell(textWatermark, 0, 0, cfg.title, cfg.titleColor, cfg.titleSize, cfg.titleAlign);
  cell(textWatermark, 0, 1, cfg.subtitle, cfg.subtitleColor, cfg.subtitleSize, cfg.subtitleAlign);
  // table.new(symVPosition + "_" + symHPosition, 5, 5): the symbol information
  const symWatermark = table.new(`${cfg.symVPosition}_${cfg.symHPosition}`, 5, 5);
  if (cfg.symInfoCheck) {
    // timeframe.period of this version of the language: "D", "W", "M" for one day / week / month
    const tf = chartTimeframe(bars, chart);
    const period = tf.replace(/^1([DWM])$/, '$1');
    // syminfo.ticker + " | " + timeframe.period + (timeframe.isminutes ? "M" : na): na adds nothing
    const minutes = tf !== '' && timeframe.info(tf).isminutes;
    const symInfo = `${tickerOf(chart)} | ${period}${minutes ? 'M' : ''}`;
    // dayofmonth / month / year of time_close in the exchange time zone
    const close = lastCloseTime(bars, tf, chart);
    const tz = timezoneOf(chart);
    const date = `${pineTime.dayofmonth(close, tz)}/${pineTime.month(close, tz)}/${pineTime.year(close, tz)}`;
    cell(symWatermark, 0, 1, symInfo, cfg.symInfoColor, cfg.symInfoSize, cfg.symInfoAlign);
    cell(symWatermark, 0, 0, date, cfg.symInfoColor, cfg.symInfoSize, cfg.symInfoAlign);
  }
  setDrawingBar(null);
  return { ...result, ...drawingOutputs(bars) };
}

export const AgFxWatermark = {
  calculate,
  metadata,
  defaultInputs,
  inputConfig,
  plotConfig,
};
