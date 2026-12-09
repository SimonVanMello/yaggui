# Changelog

Notable changes of each yaggui release. The app shows this file in its "What's new" view; keep the
entries short and written for users.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the versions
[Semantic Versioning](https://semver.org/). Sections: `Added`, `Changed`, `Deprecated`, `Removed`,
`Fixed`, `Security`. `pnpm release:version <x.y.z>` turns `Unreleased` into the new version.

## [Unreleased]

## [0.15.4] - 2026-12-09

### Fixed

- A long branch name no longer pushes the commit panel wider than the sidebar: the **Commit on …**
  button cuts the name short, keeps its shortcut visible, and shows the full label on hover. (#115)

## [0.15.3] - 2026-12-08

### Fixed

- Syntax highlighting of diffs no longer goes wrong when a change touches a multi-line construct
  (a docstring, a block comment): the removed and the added code are highlighted separately. (#113)

## [0.15.2] - 2026-12-02

### Fixed

- In the commit details, the list of changed files fills the panel down to the bottom instead of
  stopping halfway on large commits; the commit information scrolls on its own above it. (#111)

## [0.15.1] - 2026-11-30

### Fixed

- In the commit graph, a remote branch tracked by several local branches on the same commit now
  shows its cloud on the branch with the same name (`master` with `origin/master`), not on a
  branch created from it. (#110)
- Closing a file history or a blame opened from a diff goes back to that diff instead of the graph;
  the back button reads **Diff** in that case. (#110)

## [0.15.0] - 2026-11-08

### Added

- yaggui reopens with its window at the last size and position, maximized if it was. The window
  title shows the repository and branch of the active tab. (#107)
- Quitting or closing the window while a Git operation runs, an interactive rebase list is edited or
  a file edit is unsaved asks **Quit yaggui?** first and lists what is in progress. **Quit yaggui**
  is in the command palette (⌘Q, Ctrl+Q on Windows and Linux). (#107)
- A first-launch screen sets the language, the appearance and the update check, shows the Git
  found and a few key shortcuts. It can be shown again from the command palette or
  **Preferences › General**. (#107)
- **What's new** opens once by itself at the first launch after an update. Turn it off with
  **Show What's new after an update** in **Preferences › General**. (#107)
- Zoom the whole window: **Zoom in** (⌘= or ⌘+, Ctrl+= on Windows and Linux), **Zoom out** (⌘-),
  **Reset the zoom** (⌘0), from the palette, the **View** menu on macOS and a **Zoom** row in
  **Preferences › Display**. Kept per computer, never exported. (#107)
- macOS: **File › Open Recent** lists the 10 most recently opened repositories, and a **Repository**
  menu gathers Fetch, Pull, Push, New Branch…, New Tag…, Stash, Pop Stash, Open in Terminal /
  Editor / File Manager and Operation History. It is greyed out without a repository. (#107)
- **Reopen closed tab** (⌘⇧T, Ctrl+Shift+T on Windows and Linux, also in a tab's menu, the palette
  and the macOS **File** menu) brings back the last closed repository tabs one by one, at their
  former place. (#107)
- **Pin tab** keeps a repository compact at the left of the tab strip, out of **Close other tabs**
  and **Close tabs to the right**, and pinned again at the next launch. (#107)
- **Rename…** in a tab's menu gives a repository a display name, shown in tabs, on the welcome
  screen, in workspaces and in the palette. Leave it empty to go back to the folder name. (#107)
- The status bar shows when the repository was last synced ("Synced 2 minutes ago", "Never
  synced"), with the remotes and the auto-fetch state on hover; click it to fetch. It reads
  "Offline" while the remote host can't be reached. (#107)
- Activity center: a bell in the status bar lists the last 20 notifications of the session, even
  once dismissed, with an unread count. Errors open the failed command in the command log, and
  **Show activity** in the palette opens it. (#107)

## [0.14.0] - 2026-11-05

### Added

- Links in the integrated terminal open in your default browser with ⌘+click (Ctrl+click on
  Windows and Linux), for web addresses written as text and for the hyperlinks some programs print.
  Only `http://` and `https://` links open (#105).

## [0.13.0] - 2026-10-30

### Added

- **Report a bug…** copies a diagnostic report (versions of yaggui, the OS, the web view and Git,
  the latest crash report, the end of the session logs) and opens the bug form on GitHub, where you
  paste it after reading it. It is in **Preferences › General › Troubleshooting**, in the command
  palette and, on macOS, in the **Help** menu. **Copy diagnostic report** only copies it (#101).
- yaggui keeps a log of its last five sessions and a report of each internal error, on your
  computer only: **Open logs folder** shows them. After an internal error, the next launch offers
  to report it (#101).

### Fixed

- **Open the release page** opens the browser on macOS and Windows instead of a text editor (#101).

## [0.12.1] - 2026-10-30

### Fixed

- macOS: after **Update and restart**, yaggui reopens on its pinned Dock icon instead of a second
  one (#97).
- A tooltip holding a long path, such as the repository path of the **Files** button, wraps inside
  its box instead of overflowing it (#97).

## [0.12.0] - 2026-10-30

### Added

- 25 color themes: Catppuccin (Mocha, Macchiato, Frappé, Latte), VS Code (Dark Modern, Light
  Modern, Dark+, Light+), JetBrains (Darcula, Dark, Light), GitHub (Dark, Light), One Dark,
  Dracula, Nord, Tokyo Night, Gruvbox, Solarized and Rosé Pine, next to Graphite, Paper and
  Terminal. Hover a theme in **Preferences › Appearance** to preview it on the whole window, click
  to apply it. yaggui keeps one theme for the light mode and one for the dark mode (#95).
- **Theme: choose a color theme…** in the command palette lists the themes; the arrow keys preview
  them, Enter applies, Esc goes back (#95).
- Search in the preferences: type a setting's name, in English or French, or a Git key such as
  `pull.rebase` (#95).

### Changed

- The preferences have a sidebar of sections (General, Appearance, Display, Shortcuts, Tools,
  Fetch and pull, Safety, Git configuration) in a larger window. Import and Export moved to
  **General** (#95).
- The Terminal style is now the **Interface style** (monospace, square corners, dense rows) and
  works with every theme; its colors are the Terminal theme. If you used it, nothing changes on
  screen (#95).

### Fixed

- Closing a diff could bring the commit graph back to a commit it had scrolled to earlier (for
  example the bottom after pressing End) instead of where you left it (#94).

## [0.11.0] - 2026-10-29

### Added

- Hide a whole folder of branches from the graph: right-click a folder in the sidebar (such as
  `backup`, or a remote) for **Hide the folder from the graph**. Branches created in it later are
  hidden too; the checked-out branch keeps its label (#92).
- Right-clicking a branch or tag label in the **Refs** row of the commit details opens the same ref
  menu as in the graph (#90).

## [0.10.0] - 2026-10-27

### Added

- Tags on the remotes: an opt-in preference (Preferences → Behavior, off by default) adds a cloud
  to the labels of the tags a remote holds, like for branches. yaggui lists the tags of each remote
  with `git ls-remote` after every fetch, pull and push; **Learn more** under the switch explains
  how it works (#88).

## [0.9.0] - 2026-10-27

### Changed

- Auto-fetch now runs for every open repository, the tabs in the background included, instead of
  the visible tab only (#85).
- A reset (soft, mixed or hard) is refused while a merge, rebase, cherry-pick or revert is in
  progress: finish or abort the operation first. Before, a mixed or hard reset silently ended the
  merge (#86).

### Fixed

- Undo of a checkout that brought the checked-out branch up to its remote one left the whole update
  as staged changes (or carried it onto the branch you came from): the branch now goes back with
  its files (#76).
- Checking out a remote branch with local changes in the way of the update no longer moves HEAD
  before refusing: the checkout is refused up front with the files listed (#76).
- Branch cleanup: when Git refuses one of the branches midway (for example a branch a worktree
  started using in the meantime), the branches deleted before it are in the undo history and come
  back with one Undo, and the error names the branch (#76).
- Undo of a hard reset done over an unresolved conflict restores the conflict (all stages of the
  file) instead of a resolved "ours" version (#76).
- Opening the conflicts panel no longer fails when the message of the cherry-picked or reverted
  commit has a line starting with an accented character or an emoji (#82).
- Searching commits by path no longer fails when that path was a file, a symlink or a submodule in
  an older commit (#82).
- Closing the last tab of a repository (or moving it) while a commit, a push or a stash runs lets
  that operation finish instead of killing Git mid-way (#82).
- The graph shows the branches and tags an operation just created, deleted or fetched as soon as it
  finishes, without waiting for the file watcher (#82).
- Cancelling an operation no longer removes an `index.lock` taken by another Git process while Git
  stopped on its own; when Git has to be killed (always on Windows), every lock file it left under
  `.git` (branch and tag locks, `packed-refs.lock`…) is removed, so later operations do not fail
  with "File exists". A failed command that names another lock file than `index.lock` offers
  **Remove the lock…** for that file (#82).
- Unset preferences (locale, terminal, editor, tools, fonts, Git path, pull strategy) no longer log
  an "unreadable preference" warning on every read (#82).
- A repository whose upstream branch points at a missing commit opens with no upstream state
  instead of failing to open (#82).
- A revert stopped on conflicts during a bisect is shown as the revert to finish, not as the bisect;
  a bisect read back from a terminal whose bad commit is an ancestor of a good one shows **Bisect
  marks contradict each other** instead of "0 commits to test" with no result (#82).
- Showing a commit from the sidebar, the palette, a comparison, a bisect link or a search right
  after the refs changed could select the commit that sat at the same row in the previous graph
  (#78).
- The **Refs** of the selected commit's panel follow a branch or tag created on it or moved away
  from it (#78).
- The "The graph could not be loaded" alert goes away by itself once the page loads again (#78).
- A ⇧-click range longer than 1000 commits always keeps the clicked commit selected; ⇧↑ / ⇧↓ onto
  a row not loaded yet extends the selection once it arrives instead of being lost (#78).
- Comparison and branch clean-up lists had gaps between rows in compact density (#78).
- A column resize no longer keeps following the pointer after a cancelled drag (#78).
- The palette no longer shows an endless spinner for a commit search when the history changed
  meanwhile (#78).
- On Windows and Linux, a hand-edited `Ctrl+K` and a `Mod+K` are reported as the same shortcut in
  Preferences › Shortcuts (#78).
- The graph stays sharp after the window moves to a screen with another pixel density, and screen
  readers are no longer pointed at a selected row scrolled out of view (#78).
- Diff: resizing the window, dragging a panel or a working tree change no longer rebuilds the diff
  editors and loses the scroll position and the line selection (#80).
- Staging: cancelling the discard confirmation (or a failed stage / unstage) keeps the diff on the
  same file instead of moving to the next one (#80).
- Interactive rebase: choosing "Pick" on a reworded commit while editing its message no longer
  disables reordering by drag; leaving an edited list with Escape or Cancel asks for confirmation
  (#80).
- Conflicts: "Take mine / theirs" and "Mark resolved" on the file open in the merge editor with
  unsaved choices ask before dropping them (#80).
- Blame, line history, file history, reflog, commit tree: Escape and `j` / `k` work again after a
  click in the gutter of the code; "Blame of the parent" in the bottom bar starts from the clicked
  line (#80).
- Diff: the staged diff of a file that is also unstaged no longer shows the unstaged hunks while it
  loads (#80).
- Worktrees: a failed removal check shows its message in the UI language, with a Retry button
  (#80).
- Reopening a repository within a few minutes of closing its tab no longer shows the file lists,
  conflicts or remotes of the previous session; closing a tab also forgets its comparison, stash
  preview, commit hints, open diff and conflict editor (#81).
- A rendering error in a dialog or a toast shows the crash screen instead of a blank window (#81).
- Tabs opened, closed or reordered are saved at once, and the pending saves (panel sizes,
  repository layouts) are written when the window closes; a temporary failure to read the saved
  tabs at startup no longer overwrites them (#81).
- Locating a moved repository that is open in a tab reopens it from its new folder instead of
  leaving the tab on a closed session (#81).
- The Fetch menu follows the remotes added, renamed or removed in the Remotes dialog (#81).
- Global shortcuts and menu commands keep working while the branch selector or the stash list is
  open; the shortcut hints of the status bar, the welcome screen and the clean-tree actions follow
  the user's keybindings (#81).
- Importing a preferences file applies the theme, style and language at once, without a restart
  (#77).
- Text fields of the Preferences dialog (fonts, text size, tools, auto-fetch interval, Git path)
  follow an import made while the dialog is open, instead of writing the old value back on blur
  (#77).
- Git configuration editor: after removing an entry, an edit in progress no longer moves to another
  key (#77).
- Changing `pull.rebase` or `pull.ff` in the Git configuration editor updates the default strategy
  shown on the Pull button (#77).
- Preference saves no longer race each other: dragging the text size slider keeps the last value
  (#77).
- Fetch, pull and push toasts name the repository, so results can be told apart with several tabs
  open (#77).
- Scanning a folder into a new workspace no longer leaves an empty workspace behind when the import
  fails (#77).

### Security

- Protected branches are never deleted on the remote: **Delete on the remote…** and **Also delete
  the remote branch** are refused for a protected name, like a force push; the local branch alone
  can still be deleted (#76).
- "Open in editor" without a configured editor no longer hands the file to the system's generic
  opener, which ran scripts committed in a repository: it opens the system text editor (TextEdit,
  Notepad, the desktop's text application for text files) or asks you to choose an editor (#79).
- On macOS, **Files** reveals a repository folder whose name has an extension (such as `Foo.app`)
  instead of opening it, so a cloned bundle is never launched (#79).
- On Windows, the external terminal and Notepad are started from their absolute path in the system
  folders or the `PATH`, never from the current folder, and yaggui leaves the folder it was started
  from at startup (#79).
- The command log no longer shows the output of the configuration listing nor the value of
  credential settings (`credential.*`, `extraHeader`, passwords, tokens) written from the Git
  configuration editor (#79).
- The integrated terminal is limited to 8 terminals per repository, and a terminal tab can no
  longer reach the update terminal (#79).

## [0.8.0] - 2026-10-26

### Added

- Bisect from the palette: "Bisect: mark as good", "mark as bad", "skip the commit under test" and
  "end and go back to the start"; during a bisect they act on the commit under test (#72).
- "History of the selected lines" in the palette, after a selection in the blame or a commit diff
  (#72).
- Autosquash also arranges `squash!` and `amend!` commits, the way `git rebase --autosquash` does:
  a `squash!` adds its message, an `amend!` replaces it (#72).
- Bisect along first parents: with first-parent mode on, a bisect started from the graph only
  tests commits of the main line, shown by a "First parent" tag in the banner (#72).

### Changed

- Dragging a branch onto another one offers the fast-forward of whichever branch is behind: to
  bring `develop` up to a branch ahead of it, drop `develop` on that branch, or that branch on
  `develop`. The fast-forward no longer checks out the moved branch, and is disabled with the
  reason when the branches have diverged or nothing would move (#74).
- Old undo backups are cleaned at startup, with the same bounds as the undo history (the last 100
  of each repository, up to 30 days); a backup that an undoable operation still needs is always
  kept (#72).

### Fixed

- Files opened from "Browse files at this commit", and the file editor of the diff, now show their
  syntax colors: the highlighting was computed but its colors were only defined for the diff and
  the merge editor (#75).
- Applying a single file from a stash that ends in a conflict is now reported as failed in the
  status bar; the undo stays available (#70).
- Skipping during a bisect when only skipped commits are left now ends the bisect with an
  inconclusive result instead of an error (#70).

## [0.7.0] - 2026-10-23

### Added

- Undo history kept across restarts: `Mod+Z` still undoes the last operations after you quit and
  reopen yaggui (the last 100 of each repository, up to 30 days), listed under "Earlier sessions"
  in the history; an operation that can no longer be restored, because a branch moved or Git
  pruned what it needs, says why and is never partly applied (#50, #52).
- Files at a commit: browse the folders and files of any commit (commit details, graph menu or
  palette), read a file read-only with syntax highlighting, and jump to its history or blame at
  that commit. "Save as…" writes that version of the file to disk without ever replacing a file
  silently. Binary files, large texts, LFS pointers, symbolic links and submodules each get their
  own view (#59).
- Fixup commits: "Create a fixup for this commit" in the commit menu and the palette commits the
  staged changes as `fixup! <summary>`, undoable like a commit; "Autosquash" opens the interactive
  rebase with the fixups already under their targets, to review before running it (#53).
- Export your preferences and custom shortcuts to one JSON file, and import it on another machine
  (Preferences dialog or command palette). The import lists what changes before applying anything;
  the Git path, editor, terminal and diff/merge tools stay specific to each machine (#51).
- Apply a single file of a stash from the stash details (hover button or right-click), tracked or
  untracked: the stash is kept, a conflict is explained like for a whole stash, and the operation
  can be undone (#54).
- First-parent history in the graph: each branch's main line only, merges without the commits
  they brought in. Toggle it from the toolbar, the palette or `Mod+Alt+R`; it is kept per
  repository, and search and jumps follow it (#55).
- Assisted bisect: mark a commit good or bad from its menu in the graph to start, then mark each
  commit yaggui checks out from the banner (good, bad or skip) while it shows the steps left;
  markers in the graph, the first bad commit at the end, and a bisect started in a terminal or
  left open is picked up again (#61).
- History of a range of lines (`git log -L`): select lines in the blame (Shift-click) or in a
  commit diff (gutter), then "History of lines": every commit that changed them, with its change to
  those lines, followed across renames; the search can be stopped on long histories (#62).

### Fixed

- Git hooks that call `npx`, `node` or other tools installed with Homebrew, nvm or Volta failed
  with "command not found" when yaggui was started from the Dock or Finder: Git, its hooks and the
  editor and terminal yaggui opens now get the `PATH` of the login shell, read in the background at
  startup (#58).

## [0.6.0] - 2026-10-20

### Added

- Edit the message of the selected commit right from the commit details: click the message, or the
  pencil shown on hover; `Esc` cancels, `Mod+Enter` saves, and the graph stays on the rewritten
  commit (#44).

### Changed

- Checking out a remote branch (double-click on its label in the graph or the sidebar) brings an
  existing local branch that is behind it up to it, without fetching; one with commits of its own
  is left as it is (#46).

### Fixed

- Stash labels in the graph and the commit details show the stash's message instead of
  `stash@{0}` (#44).
- Fast scrolling in the commit graph and in the split diff no longer shows blank strips, and both
  diff columns stay aligned while scrolling (#42).

## [0.5.0] - 2026-10-20

### Added

- Right-click a branch or tag label in the commit graph for the same menu as in the sidebar: push a
  tag, delete it, rename or push a branch… (#40).
- Edit the message of a commit from its menu in the graph: the last commit is amended (staged
  changes are left out, undoable), an older one of the current branch is rewritten by a rebase
  (#40).

### Security

- Credentials embedded in remote URLs (`https://user:token@…`) are masked in the command log, in
  error details and in the remote and submodule dialogs (#34).

## [0.4.0] - 2026-10-19

### Added

- Edit an unstaged file right from its diff: changes are marked as you type, `Mod+S` saves, and a
  file changed on disk meanwhile is never overwritten silently (#22).
- Update button for every install channel: AUR, `.deb` and `.rpm` copies update in an integrated
  terminal (the package is checked against the release checksums first), and the Homebrew cask now
  updates itself like the `.dmg` (#21).
- "What's new" view with this changelog, opened from the installed version in the status bar, the
  command palette, Preferences or the Help menu on macOS (#24).

### Fixed

- A long repository name or path wraps inside the tab tooltip instead of running past its edge (#26).
- Held keys repeat again in the integrated terminal on macOS (holding `j` in vim moves more than one
  line) (#22).
- Welcome screen: the highlighted repository row keeps its border and no longer stays highlighted
  after the pointer leaves (#22).
- Discarding, staging or reverting the file whose diff is open closes the diff instead of showing a
  "no changes" error (#23).

## [0.3.0] - 2026-10-16

### Added

- Rendered preview of Markdown files in the diff, with their changes highlighted block by block
  (#17).
- Panel sizes, sidebar sections and graph columns are remembered per repository (#16).

### Fixed

- The Homebrew upgrade command refreshes the tap first, so it finds the new version (#15).
- The last progress lines of a Git command (such as the final rebase step) are no longer lost (#19).

## [0.2.0] - 2026-10-14

### Added

- Opt-in update check at startup, from the command palette and from Preferences, with in-app update
  where the install allows it (#14).
- Open the repository folder in the file manager from the toolbar (#11).
- Tag button next to Branch in the toolbar (#6).
- Ref pills in the graph adapt their width and shorten long names in the middle (#10).
- Clicking the file of the open diff again closes the diff (#5).

### Fixed

- Scrollbars no longer draw over popovers on macOS and Linux (#13).

### Changed

- yaggui is published to the AUR (`yaggui-bin`) and to a Homebrew tap (#4, #7).

## [0.1.0] - 2026-10-14

### Added

- First public release.
- Commit graph drawn on a canvas, smooth on very large histories; drag a branch onto another to
  merge or rebase.
- Staging by file, hunk or line, straight from the diff.
- Diff and 3-way merge editor: unified or side by side, intra-line highlighting, image diffs.
- Visual interactive rebase: reorder, squash, reword and drop by drag and drop or keyboard.
- Undo and redo for local operations.
- Workspaces to group repositories, open them as tabs and fetch them all.
- Blame, file history and reflog; submodules, worktrees and Git LFS.
- Integrated terminal, command palette and rebindable shortcuts.
- Graphite, Paper, high contrast and Terminal themes; English and French.
- Installers for macOS, Windows and Linux (#1).
