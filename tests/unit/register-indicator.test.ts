/**
 * registerIndicator(): an indicator made with defineIndicator() of oakscriptjs/script in the registry and the loader.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { defineIndicator, defineIndicatorFromJson, indicator, input, plot, hline, plotshape, alertcondition, ta, close, color } from 'oakscriptjs/script';
import type { Bar } from 'oakscriptjs';
import { indicatorRegistry, registerIndicator, unregisterIndicator } from '../../src/index';
import { loadIndicator, registerIndicator as registerInLoader } from '../../src/loader';

const BARS: Bar[] = Array.from({ length: 200 }, (_, i) => ({
  time: 1704067200 + i * 86400,
  open: 100 + Math.sin(i / 6) * 8,
  high: 104 + Math.sin(i / 6) * 8,
  low: 96 + Math.sin(i / 6) * 8,
  close: 100 + Math.sin(i / 5) * 8,
  volume: 1000,
}));

const myRsi = defineIndicator(() => {
  indicator('My RSI', { shorttitle: 'mRSI' });
  const length = input.int(14, 'Length', { minval: 1, maxval: 100 });
  const rsi = ta.rsi(close, length);
  plot(rsi, 'RSI', { color: color.purple });
  hline(70, 'Overbought');
  hline(30, 'Oversold');
  const up = ta.crossover(rsi, 30);
  plotshape(up, 'Up', { location: 'bottom', color: color.green });
  alertcondition(up, 'Up', 'RSI left the oversold zone');
}, { onWarning: null });

afterEach(() => {
  unregisterIndicator('my-rsi');
  unregisterIndicator('rsi-mine');
});

describe('registerIndicator', () => {
  it('adds a custom entry built from the definition', () => {
    const entry = registerIndicator(myRsi, { description: 'My own RSI' });
    expect(indicatorRegistry.find((e) => e.id === 'my-rsi')).toBe(entry);
    expect(entry).toMatchObject({
      id: 'my-rsi',
      group: 'custom',
      name: 'My RSI',
      shortName: 'mRSI',
      category: 'Oscillators',
      overlay: false,
      description: 'My own RSI',
      defaultInputs: { length: 14 },
      metadata: { title: 'My RSI', shortTitle: 'mRSI', overlay: false },
    });
    expect(entry.hlineConfig!.map((h) => h.price)).toEqual([70, 30]);
    expect(entry.alertConditions!.map((a) => a.title)).toEqual(['Up']);
    const r = entry.calculate(BARS, { length: 10 });
    expect(r.plots.plot0.length).toBe(BARS.length - 10);
    expect(r.markers.length).toBeGreaterThan(0);
    expect(r.bgColors).toEqual([]);
  });

  it('replaces a custom entry, refuses a built-in id, removes it', () => {
    const count = indicatorRegistry.length;
    registerIndicator(myRsi);
    registerIndicator(myRsi, { name: 'My RSI v2' });
    expect(indicatorRegistry.length).toBe(count + 1);
    expect(indicatorRegistry.find((e) => e.id === 'my-rsi')!.name).toBe('My RSI v2');
    expect(() => registerIndicator(myRsi, { id: 'rsi' })).toThrow('"rsi" is the id of a built-in indicator');
    expect(() => registerIndicator(myRsi, { id: 'My RSI' })).toThrow('lowercase letters, digits and dashes only');
    expect(() => registerIndicator({} as never)).toThrow('give an indicator made with defineIndicator()');
    expect(unregisterIndicator('my-rsi')).toBe(true);
    expect(unregisterIndicator('rsi')).toBe(false);
    expect(indicatorRegistry.length).toBe(count);
  });

  it('has a live run, and strict mode reaches the host', () => {
    const entry = registerIndicator(myRsi, { id: 'rsi-mine' });
    const run = entry.createRun!({ length: 10 });
    expect(run.update(BARS.slice(0, 150)).from).toBe(0);
    const next = run.update(BARS.slice(0, 151));
    expect(next.from).toBe(149);
    expect(next.plots).toEqual(entry.calculate(BARS.slice(0, 151), { length: 10 }).plots);
    expect(() => entry.calculate(BARS, { lenght: 10 })).toThrow('There is no input "lenght". Did you mean "length"?');
  });

  it('takes an indicator described in JSON', () => {
    const entry = registerIndicator(defineIndicatorFromJson({
      title: 'Average cross',
      inputs: { fast: 9, slow: 21 },
      values: { fastLine: 'ema(close, fast)', slowLine: 'ema(close, slow)' },
      plots: [{ title: 'Fast', value: 'fastLine', color: 'teal' }, { title: 'Slow', value: 'slowLine', color: 'orange' }],
      signals: [{ title: 'Buy', when: 'crossover(fastLine, slowLine)', position: 'below', color: 'green', alert: true }],
    }, { onWarning: null }), { id: 'rsi-mine' });
    expect(entry).toMatchObject({ id: 'rsi-mine', overlay: true, category: 'Trend', defaultInputs: { fast: 9, slow: 21 } });
    expect(entry.alertConditions!.map((a) => a.title)).toEqual(['Buy']);
    expect(entry.calculate(BARS, { fast: 5 }).markers.length).toBeGreaterThan(0);
  });

  it('is found by the loader once registered there', async () => {
    expect(await loadIndicator('rsi-mine')).toBeNull();
    registerInLoader(myRsi, { id: 'rsi-mine' });
    const loaded = (await loadIndicator('rsi-mine'))!;
    expect(loaded.calculate(BARS).plots.plot0).toEqual(myRsi.calculate(BARS).plots.plot0);
  });
});
