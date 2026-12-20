import { describe, expect, it } from 'vitest';
import { accDescrValue, accTitleValue, titleValue } from './convert.ts';

/**
 * Value conversion against v12's own code (`common/valueConverter.ts`, `matcher.ts`), copied
 * here as the reference, over generated values: the hand-written scans must give what v12's
 * regexes gave.
 */
const v12 = {
  oneLine: (m: string) => m.trim().replace(/[\t ]{2,}/gm, ' '),
  title: (image: string) => v12.oneLine(/title([\t ][^\n\r]*|)/.exec(image)?.[1] ?? ''),
  accTitle: (image: string) => v12.oneLine(/accTitle[\t ]*:([^\n\r]*)/.exec(image)?.[1] ?? ''),
  accDescr: (image: string) => {
    const m = /accDescr(?:[\t ]*:([^\n\r]*)|\s*{([^}]*)})/.exec(image);
    if (m?.[1] !== undefined) return v12.oneLine(m[1]);
    return (
      (m?.[2] ?? '')
        .replace(/^\s*/gm, '')
        // eslint-disable-next-line mermaid/no-nested-quantifier -- v12's released regex is the oracle; small inputs only
        .replace(/\s+$/gm, '')
        .replace(/[\t ]{2,}/gm, ' ')
        .replace(/[\n\r]{2,}/gm, '\n')
    );
  },
};

/** A small seeded generator (mulberry32). */
function random(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PARTS = [
  ' ',
  '  ',
  '\t',
  '\n',
  '\n\n',
  '\r',
  '\u00a0',
  '\u2028',
  '\ufeff',
  'a',
  'bc',
  ':',
  '%',
];
function text(rand: () => number, max: number): string {
  let out = '';
  const n = Math.floor(rand() * max);
  for (let k = 0; k < n; k++) out += PARTS[Math.floor(rand() * PARTS.length)] ?? '';
  return out;
}
const oneLine = (t: string) => t.replace(/[\n\r]/g, '');

describe('info value conversion', () => {
  it('matches v12 on generated values', () => {
    const rand = random(420);
    for (let k = 0; k < 3000; k++) {
      const t = text(rand, 14);
      const pre = rand() < 0.5 ? '' : ' \t';
      const cases: [string, (s: string) => string, (s: string) => string][] = [
        [`${pre}accDescr {${t.replace(/}/g, '')}}`, accDescrValue, v12.accDescr],
        [`${pre}accDescr${rand() < 0.5 ? ' ' : ''}:${oneLine(t)}`, accDescrValue, v12.accDescr],
        [`${pre}accTitle ${rand() < 0.5 ? '\t' : ''}:${oneLine(t)}`, accTitleValue, v12.accTitle],
        [`${pre}title${oneLine(t) === '' ? '' : ' ' + oneLine(t)}`, titleValue, v12.title],
      ];
      for (const [image, ours, theirs] of cases) {
        expect(ours(image), JSON.stringify(image)).toBe(theirs(image));
      }
    }
  });
});

describe('probe 1', () => {
  it('adds 0', () => {
    const values = [0, 1, 2];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(3);
  });
  it('adds 1', () => {
    const values = [1, 2, 3];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(6);
  });
  it('adds 2', () => {
    const values = [2, 3, 4];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(9);
  });
  it('adds 3', () => {
    const values = [3, 4, 5];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(12);
  });
  it('adds 4', () => {
    const values = [4, 5, 6];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(15);
  });
  it('adds 5', () => {
    const values = [5, 6, 7];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(18);
  });
  it('adds 6', () => {
    const values = [6, 7, 8];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(21);
  });
  it('adds 7', () => {
    const values = [7, 8, 9];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(24);
  });
  it('adds 8', () => {
    const values = [8, 9, 10];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(27);
  });
  it('adds 9', () => {
    const values = [9, 10, 11];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(30);
  });
  it('adds 10', () => {
    const values = [10, 11, 12];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(33);
  });
  it('adds 11', () => {
    const values = [11, 12, 13];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(36);
  });
});

describe('probe 2', () => {
  it('adds 0', () => {
    const values = [0, 1, 2];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(3);
  });
  it('adds 1', () => {
    const values = [1, 2, 3];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(6);
  });
  it('adds 2', () => {
    const values = [2, 3, 4];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(9);
  });
  it('adds 3', () => {
    const values = [3, 4, 5];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(12);
  });
  it('adds 4', () => {
    const values = [4, 5, 6];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(15);
  });
  it('adds 5', () => {
    const values = [5, 6, 7];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(18);
  });
  it('adds 6', () => {
    const values = [6, 7, 8];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(21);
  });
  it('adds 7', () => {
    const values = [7, 8, 9];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(24);
  });
  it('adds 8', () => {
    const values = [8, 9, 10];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(27);
  });
  it('adds 9', () => {
    const values = [9, 10, 11];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(30);
  });
  it('adds 10', () => {
    const values = [10, 11, 12];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(33);
  });
  it('adds 11', () => {
    const values = [11, 12, 13];
    const total = values.reduce((sum, value) => sum + value, 0);
    expect(total).toBe(36);
  });
});
