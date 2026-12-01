/**
 * Your own indicators in the registry (`registerIndicator`): an indicator made with `defineIndicator()` of
 * `oakscriptjs/script` (or any object with the same fields) becomes a registry entry of the group `custom`, listed,
 * calculated and drawn like the built-in ones.
 */
import type { Bar, InputConfig, PlotConfig, HLineConfig, FillConfig, ShapeConfig, ArrowConfig, BarColorConfig } from 'oakscriptjs';
import type { ChartContext } from './chart-context';
import type { IndicatorRun } from './live-run';
import type { IndicatorCategory, IndicatorRegistryEntry } from './index';

/** What `registerIndicator` takes: an indicator made with `defineIndicator()` of `oakscriptjs/script`. */
export interface IndicatorDefinitionLike {
  /** Default id when the options give none (defineIndicator makes it from the title). */
  id?: string;
  metadata: { title: string; shortTitle?: string; overlay: boolean };
  inputConfig: InputConfig[];
  defaultInputs: Record<string, unknown>;
  plotConfig: PlotConfig[];
  hlineConfig?: HLineConfig[];
  fillConfig?: FillConfig[];
  shapeConfig?: ShapeConfig[];
  arrowConfig?: ArrowConfig[];
  barColorConfig?: BarColorConfig[];
  alertConditions?: { id: string; title: string; message?: string }[];
  calculate(bars: Bar[], inputs?: Record<string, unknown>, chart?: ChartContext): any;
  createRun?(inputs?: Record<string, unknown>, chart?: ChartContext): { update(bars: Bar[], chart?: ChartContext): any; readonly fullRunReason?: string | null };
}

export interface RegisterIndicatorOptions {
  /** Registry id: lowercase letters, digits and dashes (default: the definition's id, made from its title). */
  id?: string;
  /** Name in the indicator list (default: the title). */
  name?: string;
  /** Name in the legend (default: the short title, else the title). */
  shortName?: string;
  description?: string;
  /** Category in the indicator list (default: 'Trend' on the price chart, 'Oscillators' in its own pane). */
  category?: IndicatorCategory;
}

/** The custom entries by id: the registry and the loader read them. */
export const customIndicators = new Map<string, IndicatorRegistryEntry>();

const slug = (title: string): string =>
  title.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'indicator';

/** The result with the marker and colour arrays always present, as the built-in entries give them. */
const withArrays = <R extends Record<string, any>>(r: R): R => ({ ...r, markers: r.markers ?? [], bgColors: r.bgColors ?? [], barColors: r.barColors ?? [] });

/** The registry entry of a definition (see `registerIndicator`). */
export function customEntry(definition: IndicatorDefinitionLike, options: RegisterIndicatorOptions = {}): IndicatorRegistryEntry {
  if (!definition || typeof definition.calculate !== 'function' || !definition.metadata || !Array.isArray(definition.inputConfig)) {
    throw new TypeError(
      'registerIndicator(): give an indicator made with defineIndicator() of oakscriptjs/script, e.g. ' +
        "registerIndicator(defineIndicator(() => { indicator('My RSI'); plot(ta.rsi(close, 14)); })).",
    );
  }
  const meta = definition.metadata;
  const id = options.id ?? definition.id ?? slug(meta.title);
  if (!/^[a-z0-9][a-z0-9-]*$/.test(id)) {
    throw new TypeError(`registerIndicator(): the id "${id}" can have lowercase letters, digits and dashes only, e.g. "my-rsi".`);
  }
  const shortTitle = meta.shortTitle ?? meta.title;
  const createRun = definition.createRun?.bind(definition);
  const optional = <K extends keyof IndicatorDefinitionLike>(key: K) => {
    const v = definition[key];
    return Array.isArray(v) && v.length ? { [key]: v } : {};
  };
  return {
    id,
    group: 'custom',
    name: options.name ?? meta.title,
    shortName: options.shortName ?? shortTitle,
    ...(options.description ? { description: options.description } : {}),
    category: options.category ?? (meta.overlay ? 'Trend' : 'Oscillators'),
    overlay: meta.overlay,
    metadata: { title: meta.title, shortTitle, overlay: meta.overlay },
    inputConfig: definition.inputConfig,
    plotConfig: definition.plotConfig,
    ...optional('hlineConfig'),
    ...optional('fillConfig'),
    ...optional('shapeConfig'),
    ...optional('arrowConfig'),
    ...optional('barColorConfig'),
    ...optional('alertConditions'),
    defaultInputs: { ...definition.defaultInputs },
    calculate: (bars: Bar[], inputs?: any, chart?: ChartContext) => withArrays(definition.calculate(bars, inputs, chart)),
    ...(createRun
      ? {
          createRun: (inputs?: any, chart?: ChartContext): IndicatorRun => {
            const run = createRun(inputs, chart);
            return {
              update: (bars: Bar[], next?: ChartContext) => withArrays(run.update(bars, next)),
              get fullRunReason() {
                return run.fullRunReason ?? null;
              },
            };
          },
        }
      : {}),
  } as IndicatorRegistryEntry;
}
