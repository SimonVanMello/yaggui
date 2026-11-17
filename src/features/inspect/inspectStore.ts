/**
 * The file history, line history, blame or reflog shown in place of the graph (M4-4, M7-7,
 * F-220 to F-223).
 *
 * Keyed by repository, like `graphNavigation`: a repository is open in one tab at most
 * (F-004), so entry points that only know the repository (sidebar, palette) can open a view.
 * A diff or a conflict opened meanwhile shows over it; `Esc` closes it. A view opened from a
 * diff replaces that diff and closing it brings the diff back.
 */
import { create } from 'zustand';

import { useTabsStore } from '../../app/tabs/tabsStore';
import { closeConflictView } from '../conflicts/conflictViewStore';
import { closeDiff, openDiff, useDiffStore, type DiffSelection } from '../diff/diffStore';
import { useRepoSessions } from '../repo/repoSessions';

/** A version of a file to blame: `rev` null is the working tree. */
export interface BlameTarget {
  path: string;
  rev: string | null;
  /** Line (0-based) to bring into view once loaded. */
  line?: number;
}

export type InspectView =
  | {
      kind: 'fileHistory';
      path: string;
      /** Commit the history starts from; `null`: HEAD. */
      rev: string | null;
    }
  | {
      kind: 'lineHistory';
      path: string;
      /** Version the line numbers refer to; `null`: the working tree. */
      rev: string | null;
      /** 1-based, inclusive. */
      start: number;
      end: number;
    }
  | {
      kind: 'blame';
      target: BlameTarget;
      /** Versions blamed before ("blame of the parent"), most recent last, for going back. */
      trail: BlameTarget[];
    }
  | {
      kind: 'reflog';
      /** `HEAD` or `refs/heads/<branch>`. */
      reference: string;
    }
  | {
      kind: 'tree';
      /** Commit whose tree is browsed (a SHA, or a revision such as `HEAD`). */
      rev: string;
      /** File or folder shown: its folders are open and the file is read. `null`: none yet. */
      path: string | null;
    };

/** The diff a view replaced, reopened when the view closes. */
interface ReturnTo {
  tabId: string;
  diff: DiffSelection;
}

interface InspectState {
  views: Partial<Record<number, InspectView>>;
  returnTo: Partial<Record<number, ReturnTo>>;
}

export const useInspectStore = create<InspectState>(() => ({ views: {}, returnTo: {} }));

/** Closing the view of `repoId` reopens a diff instead of showing the graph. */
export function useInspectReturnsToDiff(repoId: number): boolean {
  return useInspectStore((state) => state.returnTo[repoId] !== undefined);
}

export function useInspectView(repoId: number): InspectView | undefined {
  return useInspectStore((state) => state.views[repoId]);
}

export function inspectViewOf(repoId: number): InspectView | undefined {
  return useInspectStore.getState().views[repoId];
}

function show(repoId: number, view: InspectView): void {
  const tab = useTabsStore.getState().tabs.find((candidate) => candidate.repoId === repoId);
  const diff = tab ? useDiffStore.getState().open[tab.id] : undefined;
  if (tab) {
    closeDiff(tab.id);
    closeConflictView(tab.id);
  }
  useInspectStore.setState((state) => {
    // Going from one view to another (history → blame) keeps the diff the first one replaced.
    const kept = state.views[repoId] === undefined ? undefined : state.returnTo[repoId];
    const returnTo = tab && diff?.repoId === repoId ? { tabId: tab.id, diff } : kept;
    return {
      views: { ...state.views, [repoId]: view },
      returnTo: { ...state.returnTo, [repoId]: returnTo },
    };
  });
}

export function openFileHistory(repoId: number, path: string, rev: string | null = null): void {
  show(repoId, { kind: 'fileHistory', path, rev });
}

/** History of the lines `start ..= end` (1-based) of `path` in `rev` (`null`: working tree). */
export function openLineHistory(
  repoId: number,
  range: { path: string; rev: string | null; start: number; end: number },
): void {
  show(repoId, { kind: 'lineHistory', ...range });
}

export function openBlame(repoId: number, path: string, rev: string | null = null): void {
  show(repoId, { kind: 'blame', target: { path, rev }, trail: [] });
}

/** Blames another version from the open blame, remembering the current one for "Back". */
export function blameAnother(repoId: number, target: BlameTarget): void {
  const view = inspectViewOf(repoId);
  const trail = view?.kind === 'blame' ? [...view.trail, view.target] : [];
  useInspectStore.setState((state) => ({
    views: { ...state.views, [repoId]: { kind: 'blame', target, trail } },
  }));
}

/** Back to the version blamed before; `false` when there is none. */
export function blameBack(repoId: number): boolean {
  const view = inspectViewOf(repoId);
  if (view?.kind !== 'blame') return false;
  const previous = view.trail[view.trail.length - 1];
  if (!previous) return false;
  useInspectStore.setState((state) => ({
    views: {
      ...state.views,
      [repoId]: { kind: 'blame', target: previous, trail: view.trail.slice(0, -1) },
    },
  }));
  return true;
}

/** Browses the files of the commit `rev`, with `path` (a file or a folder) shown. */
export function openTree(repoId: number, rev: string, path: string | null = null): void {
  show(repoId, { kind: 'tree', rev, path });
}

/** The file or folder shown in the open tree changes (the commit stays). */
export function selectTreePath(repoId: number, path: string | null): void {
  const view = inspectViewOf(repoId);
  if (view?.kind !== 'tree' || view.path === path) return;
  useInspectStore.setState((state) => ({
    views: { ...state.views, [repoId]: { ...view, path } },
  }));
}

export function openReflog(repoId: number, reference = 'HEAD'): void {
  show(repoId, { kind: 'reflog', reference });
}

/** Back to the diff the view replaced, or to the graph. */
export function closeInspect(repoId: number): void {
  const returnTo = useInspectStore.getState().returnTo[repoId];
  useInspectStore.setState((state) => ({
    views: { ...state.views, [repoId]: undefined },
    returnTo: { ...state.returnTo, [repoId]: undefined },
  }));
  if (returnTo && useTabsStore.getState().tabs.some((tab) => tab.id === returnTo.tabId)) {
    openDiff(returnTo.tabId, returnTo.diff);
  }
}

// A closed repository forgets its view, like its graph state.
useRepoSessions.subscribe((state) => {
  const { views, returnTo } = useInspectStore.getState();
  const closed = Object.keys(views)
    .map(Number)
    .filter((repoId) => {
      const status = state.sessions[repoId]?.status;
      return views[repoId] !== undefined && status !== 'open' && status !== 'opening';
    });
  if (closed.length === 0) return;
  const open = ([repoId]: [string, unknown]) => !closed.includes(Number(repoId));
  useInspectStore.setState({
    views: Object.fromEntries(Object.entries(views).filter(open)),
    returnTo: Object.fromEntries(Object.entries(returnTo).filter(open)),
  });
});
