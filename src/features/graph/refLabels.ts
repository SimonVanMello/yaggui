import type { RefLabel } from '../../ipc';
import { stashTitle } from '../sidebar/sidebarRows';
import type { RemoteTagMap } from './remoteTags';

export type DisplayRefKind = 'head' | 'local' | 'remote' | 'tag' | 'stash';

/** A label as shown on a row: a local branch absorbs its remote at the same commit (F-023). */
export interface DisplayRef {
  key: string;
  kind: DisplayRefKind;
  /** Identifies the ref: `main`, `origin/main`, `stash@{0}`. */
  name: string;
  /** Text of the pill: the name, or a stash's message without Git's `On main:` prefix. */
  text: string;
  /** Checked out branch, or detached HEAD. */
  isHead: boolean;
  /**
   * Remote shown as a cloud: the remote branch merged into a local label (`origin/main`), or
   * the remotes holding a tag (`origin, upstream`).
   */
  remote: string | null;
  /** Branch name a checkout would use (`null` for tags and stashes). */
  branch: string | null;
}

const ORDER: Record<DisplayRefKind, number> = { head: 0, local: 1, remote: 2, tag: 3, stash: 4 };

export function isDisplayRefKind(kind: string): kind is DisplayRefKind {
  return kind in ORDER;
}

/** A ref label of a graph row, as a right click on it designates it. */
export interface MenuRef {
  kind: DisplayRefKind;
  name: string;
}

/** The ref label (pill) a right click landed on, if any. */
export function refOfEvent(event: { target: EventTarget }): MenuRef | null {
  const pill =
    event.target instanceof Element
      ? event.target.closest<HTMLElement>('[data-ref-kind][data-ref-name]')
      : null;
  const kind = pill?.dataset.refKind;
  const name = pill?.dataset.refName;
  return kind && name && isDisplayRefKind(kind) ? { kind, name } : null;
}

/** Remote part of `origin/feat/x` matching a local branch `feat/x`. */
function sameShortName(remote: string, local: string): boolean {
  const slash = remote.indexOf('/');
  return slash > 0 && remote.slice(slash + 1) === local;
}

/** `remoteTags`: tags known to be on a remote (opt-in), `null` when not shown. */
export function displayRefs(
  labels: readonly RefLabel[],
  remoteTags: RemoteTagMap | null = null,
): DisplayRef[] {
  const remotes = labels.filter((l) => l.kind === 'remoteBranch');
  const locals = labels.filter((l) => l.kind === 'localBranch');
  const merged = new Set<string>();
  const pairs = new Map<RefLabel, string>();
  // By strength of the match, not label order: `feat/x` created from `origin/main` tracks it
  // too, and sorts before `main`, yet `origin/main` belongs to `main`.
  const passes: ((remote: string, local: RefLabel) => boolean)[] = [
    (r, l) => r === l.upstream && sameShortName(r, l.name),
    (r, l) => r === l.upstream,
    (r, l) => sameShortName(r, l.name),
  ];
  for (const matches of passes) {
    for (const local of locals) {
      if (pairs.has(local)) continue;
      const remote = remotes.find((r) => !merged.has(r.name) && matches(r.name, local));
      if (remote) {
        merged.add(remote.name);
        pairs.set(local, remote.name);
      }
    }
  }

  const out: DisplayRef[] = locals.map((label) => ({
    key: label.fullName,
    kind: 'local',
    name: label.name,
    text: label.name,
    isHead: label.isHead,
    remote: pairs.get(label) ?? null,
    branch: label.name,
  }));
  for (const label of labels) {
    switch (label.kind) {
      case 'localBranch':
        break;
      case 'remoteBranch':
        if (!merged.has(label.name)) {
          out.push({
            key: label.fullName,
            kind: 'remote',
            name: label.name,
            text: label.name,
            isHead: false,
            remote: null,
            branch: label.name,
          });
        }
        break;
      case 'head':
        out.push({
          key: 'HEAD',
          kind: 'head',
          name: label.name,
          text: label.name,
          isHead: true,
          remote: null,
          branch: null,
        });
        break;
      case 'tag':
        out.push({
          key: label.fullName,
          kind: 'tag',
          name: label.name,
          text: label.name,
          isHead: false,
          remote: remoteTags?.get(label.name)?.join(', ') ?? null,
          branch: null,
        });
        break;
      case 'stash':
        out.push({
          key: `${label.fullName}:${label.name}`,
          kind: 'stash',
          name: label.name,
          text: label.message ? stashTitle(label.message) : label.name,
          isHead: false,
          remote: null,
          branch: null,
        });
        break;
    }
  }
  return out.sort((a, b) => ORDER[a.kind] - ORDER[b.kind] || Number(b.isHead) - Number(a.isHead));
}

/** Splits labels into the ones shown and the overflow (`+N`), keeping HEAD visible. */
export function splitOverflow(
  refs: readonly DisplayRef[],
  max: number,
): { shown: DisplayRef[]; hidden: DisplayRef[] } {
  if (refs.length <= max) return { shown: [...refs], hidden: [] };
  // One slot goes to the `+N` chip.
  const keep = Math.max(1, max - 1);
  return { shown: refs.slice(0, keep), hidden: refs.slice(keep) };
}
