import { describe, expect, it } from 'vitest';
import { createMermaid } from '@mermaid-js/mermaid-max';

/**
 * PR 8183: a click callback that is dropped because `securityLevel` is not `loose` must say so
 * in its warning: the message names the node and the current security level, and the level
 * that callbacks need.
 */
const SOURCE = 'flowchart TD\n  nodeA[nodeA]\n  click nodeA call someCallback()\n';

describe('flowchart click callback warning (PR 8183)', () => {
  it('warns when a click callback is ignored because securityLevel is not loose', async () => {
    const m = createMermaid();
    m.initialize({ securityLevel: 'strict' });
    const result = await m.render('d', SOURCE);
    const warnings = result.warnings.filter((w) => w.code === 'CALLBACK_IGNORED');

    expect(warnings).toHaveLength(1);
    expect(warnings[0]!.message).toContain('nodeA');
    expect(warnings[0]!.message).toContain('loose');
    expect(warnings[0]!.message).toContain('strict');
  });

  it('does not warn when securityLevel is loose', async () => {
    const m = createMermaid();
    m.initialize({ securityLevel: 'loose' });
    const result = await m.render('d', SOURCE);

    expect(result.warnings.map((w) => w.code)).not.toContain('CALLBACK_IGNORED');
  });
});
