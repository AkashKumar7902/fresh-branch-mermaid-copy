// D954: the fixture's front matter sets `showValues: true`, and front matter overrides the config
// passed to a render, so each render here rewrites the value in the source itself.
import { describe, expect, it } from 'vitest';
import { renderSankeyForTest } from './harness.ts';
import { fixture } from './sources.fixtures.ts';

const SOURCE = fixture('nightly-check/link-thickness-with-show-values');

const widths = async (showValues: boolean): Promise<number[]> => {
  const source = SOURCE.replace('showValues: true', `showValues: ${showValues}`);
  expect(source).toContain(`showValues: ${showValues}`);
  const { svg } = await renderSankeyForTest(source);
  return [...svg.matchAll(/<path\b[^>]*?stroke-width="([^"]*)"/g)].map((m) => Number(m[1]));
};

describe('link thickness with showValues set in the source (D954)', () => {
  it('is the same with showValues off and on', async () => {
    const off = await widths(false);
    const on = await widths(true);
    expect(off).toHaveLength(2);
    expect(on).toEqual(off);
  });
});
