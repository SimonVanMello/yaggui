import { LanguageDescription } from '@codemirror/language';
import { describe, expect, it } from 'vitest';

import type { DiffHunk, TextDiff } from '../../ipc';
import { splitModel, unifiedModel, type DiffLine } from './diffModel';
import { highlighter, languages } from './editor';
import { sideTokens } from './sideHighlight';

function textDiff(hunk: Omit<DiffHunk, 'id' | 'header'>): TextDiff {
  return {
    hunks: [{ id: 'h', header: '', ...hunk }],
    additions: 1,
    deletions: 1,
    oldEncoding: 'utf8',
    newEncoding: 'utf8',
    oldLineEnding: 'lf',
    newLineEnding: 'lf',
    oldMissingNewline: false,
    newMissingNewline: false,
    oldLineCount: 6,
    newLineCount: 6,
  };
}

// A docstring opener changed on its own line: parsed together, the removed `"""` and the added
// one would cancel out, and the closing `"""` would open a string running to the end.
const diff = textDiff({
  oldStart: 1,
  oldLines: 6,
  newStart: 1,
  newLines: 6,
  kinds: ' -+    ',
  lines: [
    'def f():',
    '    """Old doc.',
    '    """New doc.',
    '    Args: none',
    '    """',
    '    res = []',
    '    return res',
  ],
});

async function python() {
  const description = LanguageDescription.matchFilename(await languages(), 'a.py');
  if (!description) throw new Error('no python');
  return (await description.load()).language.parser;
}

function classesOf(lines: DiffLine[], tokens: ReturnType<typeof sideTokens>, text: string) {
  const row = lines.findIndex((line) => line.text === text);
  return (tokens[row] ?? []).map((t) => t.className);
}

describe('sideTokens', () => {
  it('parses each side of a unified diff on its own', async () => {
    const { lines } = unifiedModel(diff);
    const tokens = sideTokens(lines, 'unified', await python(), highlighter);
    expect(classesOf(lines, tokens, '    """Old doc.')).toEqual(['tok-string']);
    expect(classesOf(lines, tokens, '    """New doc.')).toEqual(['tok-string']);
    expect(classesOf(lines, tokens, '    Args: none')).toEqual(['tok-string']);
    expect(classesOf(lines, tokens, '    res = []')).not.toContain('tok-string');
    expect(classesOf(lines, tokens, '    return res')).toContain('tok-keyword');
  });

  it('cuts a multi-line token at each line end, in columns of the row', async () => {
    const { lines } = unifiedModel(diff);
    const tokens = sideTokens(lines, 'unified', await python(), highlighter);
    const row = lines.findIndex((line) => line.text === '    """New doc.');
    expect(tokens[row]).toEqual([{ from: 4, to: 15, className: 'tok-string' }]);
  });

  it('leaves split fillers out of the parse', async () => {
    const { left, right } = splitModel(diff);
    const parser = await python();
    for (const [lines, side] of [
      [left, 'old'],
      [right, 'new'],
    ] as const) {
      const tokens = sideTokens(lines, side, parser, highlighter);
      expect(classesOf(lines, tokens, '    return res')).toContain('tok-keyword');
      expect(classesOf(lines, tokens, '    res = []')).not.toContain('tok-string');
    }
  });
});
