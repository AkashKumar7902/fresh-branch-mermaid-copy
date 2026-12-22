// PR 6970 (mermaid-js/mermaid#6632): link thickness stays the same whether `showValues` is on or
// off. v12 grew `nodePadding` by 15 under `showValues`, which squeezed the links of a layer with
// several nodes. The links also carry `vector-effect="non-scaling-stroke"` and are at least 1 wide.
import { describe, expect, it } from 'vitest';
import { renderSankeyForTest } from './harness.ts';
import { fixture } from './sources.fixtures.ts';

const SOURCE = fixture('nightly-check/link-thickness-with-show-values');

/** Every `<path>` start tag's attributes, in document order. */
function paths(svg: string): Record<string, string>[] {
  return [...svg.matchAll(/<path\b([^>]*?)\/?>/g)].map((m) => {
    const attrs: Record<string, string> = {};
    for (const a of m[1]!.matchAll(/([\w:-]+)="([^"]*)"/g)) attrs[a[1]!] = a[2]!;
    return attrs;
  });
}

const render = (showValues: boolean) =>
  renderSankeyForTest(SOURCE, { config: { sankey: { showValues } } });

describe('link thickness (PR 6970)', () => {
  it('should maintain consistent link thickness regardless of showValues setting', async () => {
    const without = paths((await render(false)).svg).map((p) => Number(p['stroke-width']));
    const withValues = paths((await render(true)).svg).map((p) => Number(p['stroke-width']));
    expect(without).toHaveLength(2);
    expect(withValues).toHaveLength(without.length);
    // Compare thicknesses - they should be within 1px of each other
    without.forEach((thickness, i) => {
      expect(Math.abs(thickness - withValues[i]!)).toBeLessThanOrEqual(1);
    });
  });

  it('draws every link with a non-scaling stroke, at least 1 wide, under both settings', async () => {
    for (const showValues of [false, true]) {
      const links = paths((await render(showValues)).svg);
      expect(links).toHaveLength(2);
      for (const link of links) {
        expect(link['vector-effect']).toBe('non-scaling-stroke');
        expect(Number(link['stroke-width'])).toBeGreaterThanOrEqual(1);
      }
    }
  });
});
