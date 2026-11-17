import { beforeEach, describe, expect, it } from 'vitest';

import { useTabsStore } from '../../app/tabs/tabsStore';
import { closeDiff, openDiff, useDiffStore, type DiffSelection } from '../diff/diffStore';

import {
  blameAnother,
  blameBack,
  closeInspect,
  inspectViewOf,
  openBlame,
  openFileHistory,
  openReflog,
  openTree,
  selectTreePath,
  useInspectStore,
} from './inspectStore';

beforeEach(() => {
  useInspectStore.setState({ views: {}, returnTo: {} });
  useDiffStore.setState({ open: {} });
  const initial = useTabsStore.getInitialState();
  const [first] = initial.tabs;
  if (!first) throw new Error('no initial tab');
  useTabsStore.setState({
    ...initial,
    tabs: [{ ...first, id: 't1', repoId: 1 }],
    activeTabId: 't1',
  });
});

const DIFF: DiffSelection = {
  repoId: 1,
  target: { kind: 'commits', from: null, to: 'abc' },
  path: 'a.txt',
  oldPath: null,
};

describe('inspect store', () => {
  it('keeps one view per repository', () => {
    openFileHistory(1, 'a.txt');
    openReflog(2);
    expect(inspectViewOf(1)).toEqual({ kind: 'fileHistory', path: 'a.txt', rev: null });
    expect(inspectViewOf(2)).toEqual({ kind: 'reflog', reference: 'HEAD' });
    openBlame(1, 'a.txt', 'abc');
    expect(inspectViewOf(1)?.kind).toBe('blame');
    closeInspect(1);
    expect(inspectViewOf(1)).toBeUndefined();
    expect(inspectViewOf(2)).toBeDefined();
  });

  it('walks back through the versions blamed', () => {
    openBlame(1, 'new.txt', null);
    blameAnother(1, { path: 'new.txt', rev: 'p1', line: 4 });
    blameAnother(1, { path: 'old.txt', rev: 'p2' });
    expect(inspectViewOf(1)).toMatchObject({
      target: { path: 'old.txt', rev: 'p2' },
      trail: [
        { path: 'new.txt', rev: null },
        { path: 'new.txt', rev: 'p1', line: 4 },
      ],
    });
    expect(blameBack(1)).toBe(true);
    expect(inspectViewOf(1)).toMatchObject({
      target: { rev: 'p1', line: 4 },
      trail: [{ rev: null }],
    });
    expect(blameBack(1)).toBe(true);
    expect(blameBack(1)).toBe(false);
    // A new blame starts a new trail.
    openBlame(1, 'x.txt');
    expect(inspectViewOf(1)).toMatchObject({ trail: [] });
  });

  it('browses the tree of a commit and remembers the file shown', () => {
    openTree(1, 'abc', 'src/a.ts');
    expect(inspectViewOf(1)).toEqual({ kind: 'tree', rev: 'abc', path: 'src/a.ts' });
    selectTreePath(1, 'src/b.ts');
    expect(inspectViewOf(1)).toEqual({ kind: 'tree', rev: 'abc', path: 'src/b.ts' });
    selectTreePath(1, null);
    expect(inspectViewOf(1)).toEqual({ kind: 'tree', rev: 'abc', path: null });
    // Another view is left alone.
    openReflog(1);
    selectTreePath(1, 'x');
    expect(inspectViewOf(1)).toEqual({ kind: 'reflog', reference: 'HEAD' });
  });

  it('goes back to the diff it was opened from', () => {
    openDiff('t1', DIFF);
    openFileHistory(1, 'a.txt');
    expect(useDiffStore.getState().open.t1).toBeUndefined();
    // History → blame keeps the diff to go back to.
    openBlame(1, 'a.txt', 'abc');
    closeInspect(1);
    expect(inspectViewOf(1)).toBeUndefined();
    expect(useDiffStore.getState().open.t1).toEqual(DIFF);
    expect(useInspectStore.getState().returnTo[1]).toBeUndefined();
  });

  it('goes back to the graph when no diff was open', () => {
    openDiff('t1', DIFF);
    openFileHistory(1, 'a.txt');
    closeInspect(1);
    closeDiff('t1');
    openReflog(1);
    closeInspect(1);
    expect(useDiffStore.getState().open.t1).toBeUndefined();
  });
});
