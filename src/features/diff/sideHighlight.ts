import type { Language } from '@codemirror/language';
import { highlightTree, type Highlighter } from '@lezer/highlight';

import type { DiffLine } from './diffModel';
import type { EditorSide } from './editor';

/** A highlighted range of one row, in columns of that row's text. */
export interface RowToken {
  from: number;
  to: number;
  className: string;
}

/**
 * Syntax tokens of every row, parsed one side of the diff at a time.
 *
 * The rendered document cannot be parsed as is: a unified diff interleaves removed and added
 * lines, so a construct opened on a removed line and again on its replacement (a `"""`, a block
 * comment) reads as opened then closed, and the rest of the file is highlighted inside out.
 * Each side is rebuilt from the rows it owns (context rows belong to both), parsed alone, and
 * its tokens are mapped back to those rows. Split columns hold one side plus empty fillers,
 * which are left out the same way.
 */
export function sideTokens(
  lines: readonly DiffLine[],
  side: EditorSide,
  parser: Language['parser'],
  highlighter: Highlighter,
): RowToken[][] {
  const out: RowToken[][] = lines.map(() => []);
  const owners: ('old' | 'new')[] = side === 'unified' ? ['old', 'new'] : [side];
  for (const owner of owners) {
    const rows: number[] = [];
    lines.forEach((line, row) => {
      if ((owner === 'old' ? line.oldNo : line.newNo) !== null) rows.push(row);
    });
    // Context rows are parsed on both sides of a unified view, painted from the new one only.
    const paint = (row: number) =>
      side !== 'unified' || owner === 'new' || lines[row]?.kind !== 'context';
    highlightRows(lines, rows, paint, parser, highlighter, out);
  }
  return out;
}

function highlightRows(
  lines: readonly DiffLine[],
  rows: readonly number[],
  paint: (row: number) => boolean,
  parser: Language['parser'],
  highlighter: Highlighter,
  out: RowToken[][],
): void {
  if (rows.length === 0) return;
  const starts: number[] = [];
  let length = 0;
  for (const row of rows) {
    starts.push(length);
    length += (lines[row]?.text.length ?? 0) + 1;
  }
  const tree = parser.parse(rows.map((row) => lines[row]?.text ?? '').join('\n'));
  let first = 0;
  highlightTree(tree, highlighter, (from, to, className) => {
    // Tokens come in document order: the first row a token can touch only moves forward.
    while (first + 1 < rows.length && (starts[first + 1] ?? Infinity) <= from) first++;
    // A token can span rows (a multi-line string): it is cut at each line end.
    for (let at = first; at < rows.length; at++) {
      const start = starts[at] ?? 0;
      if (start >= to) break;
      const row = rows[at] ?? 0;
      const end = start + (lines[row]?.text.length ?? 0);
      const a = Math.max(from, start);
      const b = Math.min(to, end);
      if (b > a && paint(row)) out[row]?.push({ from: a - start, to: b - start, className });
    }
  });
}
