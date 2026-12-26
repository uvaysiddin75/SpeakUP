import type { GitGoal } from "@/data/study/types";

/**
 * A small git for lessons. It knows the commands of the course and answers like the real one.
 * Every command returns a new repository, the old one is never changed.
 */
type Files = Readonly<Record<string, string>>;
type Commit = { id: string; parents: readonly string[]; message: string; tree: Files };

export type Repo = {
  inited: boolean;
  /** What is in the folder. */
  files: Files;
  /** What will go into the next commit. */
  index: Files;
  commits: Readonly<Record<string, Commit>>;
  branches: Readonly<Record<string, string>>;
  head: string;
  merging: string | null;
  remote: string | null;
  /** Branches on the server. */
  server: Readonly<Record<string, string>>;
  upstream: readonly string[];
  used: readonly string[];
};

export const EMPTY_REPO: Repo = {
  inited: false, files: {}, index: {}, commits: {}, branches: {}, head: "main", merging: null, remote: null, server: {}, upstream: [], used: [],
};

type Answer = readonly [repo: Repo, output: string];

const without = (record: Files, key: string) => Object.fromEntries(Object.entries(record).filter(([name]) => name !== key));

function hash(text: string) {
  let a = 2166136261;
  let b = 5381;
  for (const char of text) {
    a = Math.imul(a ^ char.codePointAt(0)!, 16777619);
    b = Math.imul(b, 33) ^ char.codePointAt(0)!;
  }
  return ((a >>> 0).toString(16) + (b >>> 0).toString(16)).padEnd(7, "0").slice(0, 7);
}

const tip = (repo: Repo) => repo.commits[repo.branches[repo.head] ?? ""];
const tree = (repo: Repo): Files => tip(repo)?.tree ?? {};

/** The commit and everything before it. */
function history(repo: Repo, id: string | undefined): Commit[] {
  const seen = new Map<string, Commit>();
  const queue = id ? [id] : [];
  while (queue.length) {
    const commit = repo.commits[queue.shift()!];
    if (!commit || seen.has(commit.id)) continue;
    seen.set(commit.id, commit);
    queue.push(...commit.parents);
  }
  // Commits are created one after another, so the order of creation is the order of time.
  const order = Object.keys(repo.commits);
  return [...seen.values()].sort((x, y) => order.indexOf(y.id) - order.indexOf(x.id));
}

function patterns(repo: Repo) {
  return (repo.files[".gitignore"] ?? "").split("\n").map((line) => line.trim()).filter((line) => line && !line.startsWith("#"));
}
const ignored = (repo: Repo, file: string) =>
  patterns(repo).some((pattern) =>
    pattern.startsWith("*") ? file.endsWith(pattern.slice(1)) : pattern.endsWith("/") ? file.startsWith(pattern) : file === pattern,
  );

function changes(from: Files, to: Files) {
  return [...new Set([...Object.keys(from), ...Object.keys(to)])]
    .sort()
    .filter((file) => from[file] !== to[file])
    .map((file) => ({ file, kind: from[file] === undefined ? "new file" : to[file] === undefined ? "deleted" : "modified" }));
}

const stagedOf = (repo: Repo) => changes(tree(repo), repo.index);
const unstagedOf = (repo: Repo) => changes(repo.index, repo.files).filter(({ file }) => repo.index[file] !== undefined);
const untrackedOf = (repo: Repo) =>
  Object.keys(repo.files).filter((file) => repo.index[file] === undefined && !ignored(repo, file)).sort();

function status(repo: Repo) {
  const staged = stagedOf(repo);
  const unstaged = unstagedOf(repo);
  const untracked = untrackedOf(repo);
  const lines = [`On branch ${repo.head}`];
  if (repo.merging) lines.push("You are still merging. Fix the file, then: git add, git commit");
  if (!tip(repo)) lines.push("", "No commits yet");
  if (staged.length) lines.push("", "Changes to be committed:", ...staged.map(({ file, kind }) => `        ${kind}:   ${file}`));
  if (unstaged.length) lines.push("", "Changes not staged for commit:", ...unstaged.map(({ file, kind }) => `        ${kind}:   ${file}`));
  if (untracked.length) lines.push("", "Untracked files:", ...untracked.map((file) => `        ${file}`));
  if (!staged.length && !unstaged.length && !untracked.length) lines.push("nothing to commit, working tree clean");
  return lines.join("\n");
}

function diff(from: Files, to: Files) {
  return changes(from, to)
    .map(({ file }) => {
      const before = from[file] === undefined ? [] : from[file].split("\n");
      const after = to[file] === undefined ? [] : to[file].split("\n");
      return [
        `diff ${file}`,
        ...before.filter((line) => !after.includes(line)).map((line) => `- ${line}`),
        ...after.filter((line) => !before.includes(line)).map((line) => `+ ${line}`),
      ].join("\n");
    })
    .join("\n\n");
}

/** Puts a commit on the current branch. */
function commitTo(repo: Repo, message: string): Answer {
  const parents = [repo.branches[repo.head], repo.merging].filter((id): id is string => Boolean(id));
  const id = hash(`${Object.keys(repo.commits).length}${parents.join()}${message}${JSON.stringify(repo.index)}`);
  const count = stagedOf(repo).length;
  return [
    {
      ...repo,
      commits: { ...repo.commits, [id]: { id, parents, message, tree: repo.index } },
      branches: { ...repo.branches, [repo.head]: id },
      merging: null,
    },
    `[${repo.head}${parents.length ? "" : " (root-commit)"} ${id}] ${message}\n ${count} file${count === 1 ? "" : "s"} changed`,
  ];
}

/** Shows another commit in the folder. Files that git doesn't know stay where they are. */
function show(repo: Repo, target: Files): Pick<Repo, "files" | "index"> {
  const untracked = Object.fromEntries(Object.entries(repo.files).filter(([file]) => repo.index[file] === undefined));
  return { files: { ...untracked, ...target }, index: target };
}

const isDirty = (repo: Repo) => stagedOf(repo).length > 0 || unstagedOf(repo).length > 0;

function switchTo(repo: Repo, name: string | undefined, create: boolean): Answer {
  if (!name) return [repo, "fatal: write the name of a branch"];
  if (create) {
    if (repo.branches[name]) return [repo, `fatal: a branch named '${name}' already exists`];
    const id = repo.branches[repo.head];
    return [{ ...repo, head: name, branches: id ? { ...repo.branches, [name]: id } : repo.branches }, `Switched to a new branch '${name}'`];
  }
  if (name === repo.head) return [repo, `Already on '${name}'`];
  const target = repo.commits[repo.branches[name] ?? ""];
  if (!target) return [repo, `fatal: invalid reference: ${name}`];
  if (isDirty(repo)) return [repo, "error: Your local changes would be overwritten.\nPlease commit your changes first."];
  return [{ ...repo, head: name, ...show(repo, target.tree) }, `Switched to branch '${name}'`];
}

function mergeIn(repo: Repo, name: string | undefined): Answer {
  const other = repo.branches[name ?? ""];
  const own = repo.branches[repo.head];
  if (!other || !own) return [repo, `merge: ${name ?? ""} - not something we can merge`];
  if (isDirty(repo)) return [repo, "error: Please commit your changes before you merge."];
  const ours = history(repo, own);
  if (ours.some((commit) => commit.id === other)) return [repo, "Already up to date."];
  const theirs = history(repo, other);
  const theirTree = repo.commits[other]!.tree;
  if (theirs.some((commit) => commit.id === own)) {
    return [
      { ...repo, branches: { ...repo.branches, [repo.head]: other }, ...show(repo, theirTree) },
      `Updating ${own}..${other}\nFast-forward\n${changes(tree(repo), theirTree).map(({ file }) => ` ${file}`).join("\n")}`,
    ];
  }
  const base = theirs.find((commit) => ours.some(({ id }) => id === commit.id))?.tree ?? {};
  const ourTree = tree(repo);
  const merged: Record<string, string> = {};
  const conflicts: string[] = [];
  for (const file of new Set([...Object.keys(ourTree), ...Object.keys(theirTree)])) {
    const [b, o, t] = [base[file], ourTree[file], theirTree[file]];
    const picked = o === t || t === b ? o : o === b ? t : null;
    if (picked === null) {
      conflicts.push(file);
      merged[file] = `<<<<<<< HEAD\n${o ?? ""}\n=======\n${t ?? ""}\n>>>>>>> ${name}`;
    } else if (picked !== undefined) merged[file] = picked;
  }
  const next: Repo = { ...repo, ...show(repo, merged), merging: other };
  if (conflicts.length) {
    // Files in conflict wait for `git add`.
    const index = { ...merged };
    for (const file of conflicts) index[file] = ourTree[file] ?? "";
    return [
      { ...next, index },
      `${conflicts.map((file) => `CONFLICT (content): Merge conflict in ${file}`).join("\n")}\nAutomatic merge failed; fix conflicts and then commit the result.`,
    ];
  }
  const [done] = commitTo(next, `Merge branch '${name}'`);
  return [done, "Merge made by the 'ort' strategy."];
}

/** Splits a line into words. Quotes keep a phrase together. */
export function words(line: string) {
  return [...line.matchAll(/"([^"]*)"|'([^']*)'|“([^”]*)”|«([^»]*)»|(>>|>)|([^\s"'>]+)/g)].map(
    (match) => match[1] ?? match[2] ?? match[3] ?? match[4] ?? match[5] ?? match[6] ?? "",
  );
}

function git(repo: Repo, args: string[]): Answer {
  const [command, ...rest] = args;
  if (!command) return [repo, "git init, status, add, commit, log, diff, restore, branch, switch, merge, remote, push, pull"];
  if (command === "init") {
    return repo.inited ? [repo, "Reinitialized existing Git repository"] : [{ ...repo, inited: true }, "Initialized empty Git repository"];
  }
  if (!repo.inited) return [repo, "fatal: not a git repository (run git init first)"];
  const names = rest.filter((word) => !word.startsWith("-"));

  switch (command) {
    case "status":
      return [repo, status(repo)];
    case "add": {
      const all = names.includes(".") || rest.includes("-A") || rest.includes("--all");
      if (!all && !names.length) return [repo, "Nothing specified, nothing added."];
      const missing = names.find((file) => file !== "." && repo.files[file] === undefined && repo.index[file] === undefined);
      if (missing) return [repo, `fatal: pathspec '${missing}' did not match any files`];
      const hidden = names.find((file) => file !== "." && repo.index[file] === undefined && ignored(repo, file));
      if (hidden) return [repo, `The following paths are ignored by your .gitignore file:\n${hidden}`];
      const files = all
        ? [...new Set([...Object.keys(repo.index), ...Object.keys(repo.files)])].filter((file) => repo.index[file] !== undefined || !ignored(repo, file))
        : names;
      const index: Record<string, string> = { ...repo.index };
      for (const file of files) {
        if (repo.files[file] === undefined) delete index[file];
        else index[file] = repo.files[file];
      }
      return [{ ...repo, index }, ""];
    }
    case "rm": {
      const file = names[0];
      if (!file || repo.index[file] === undefined) return [repo, `fatal: pathspec '${file ?? ""}' did not match any files`];
      return [{ ...repo, index: without(repo.index, file), files: rest.includes("--cached") ? repo.files : without(repo.files, file) }, `rm '${file}'`];
    }
    case "commit": {
      const flag = rest.findIndex((word) => /^-a?m$/.test(word) || word === "--message");
      const ready = rest.includes("-am") || rest.includes("-a") ? { ...repo, index: { ...repo.index, ...Object.fromEntries(unstagedOf(repo).filter(({ kind }) => kind !== "deleted").map(({ file }) => [file, repo.files[file]!])) } } : repo;
      const message = flag >= 0 ? rest[flag + 1] : repo.merging ? "Merge" : undefined;
      if (!message) return [repo, 'Write a message: git commit -m "What I have done"'];
      if (repo.merging && unstagedOf(ready).length) return [repo, "error: Committing is not possible because you have unmerged files.\nFix them and run git add."];
      if (!stagedOf(ready).length && !repo.merging) return [repo, status(repo)];
      return commitTo(ready, message);
    }
    case "log": {
      const list = history(repo, repo.branches[repo.head]);
      if (!list.length) return [repo, `fatal: your current branch '${repo.head}' does not have any commits yet`];
      const labels = (id: string) => {
        const here = Object.keys(repo.branches).filter((name) => repo.branches[name] === id);
        const names = [...(here.includes(repo.head) ? [`HEAD -> ${repo.head}`] : []), ...here.filter((name) => name !== repo.head), ...Object.keys(repo.server).filter((name) => repo.server[name] === id).map((name) => `origin/${name}`)];
        return names.length ? ` (${names.join(", ")})` : "";
      };
      return [repo, list.map(({ id, message }) => `${id}${labels(id)} ${message}`).join("\n")];
    }
    case "diff":
      return [repo, rest.includes("--staged") || rest.includes("--cached") ? diff(tree(repo), repo.index) : diff(Object.fromEntries(Object.keys(repo.index).map((f) => [f, repo.index[f]!])), Object.fromEntries(Object.entries(repo.files).filter(([file]) => repo.index[file] !== undefined)))];
    case "restore": {
      const file = names[0];
      if (!file) return [repo, "fatal: you must specify path(s) to restore"];
      const all = file === ".";
      if (rest.includes("--staged")) {
        if (all) return [{ ...repo, index: tree(repo) }, ""];
        const old = tree(repo)[file];
        return [{ ...repo, index: old === undefined ? without(repo.index, file) : { ...repo.index, [file]: old } }, ""];
      }
      if (all) return [{ ...repo, files: { ...repo.files, ...repo.index } }, ""];
      if (repo.index[file] === undefined) return [repo, `error: pathspec '${file}' did not match any file(s) known to git`];
      return [{ ...repo, files: { ...repo.files, [file]: repo.index[file] } }, ""];
    }
    case "branch": {
      const name = names[0];
      if (!name) {
        const list = Object.keys(repo.branches).sort();
        return [repo, list.map((item) => (item === repo.head ? `* ${item}` : `  ${item}`)).join("\n")];
      }
      if (rest.includes("-d") || rest.includes("-D")) {
        if (name === repo.head) return [repo, `error: cannot delete branch '${name}' used by worktree`];
        const id = repo.branches[name];
        if (!id) return [repo, `error: branch '${name}' not found`];
        if (rest.includes("-d") && !history(repo, repo.branches[repo.head]).some((commit) => commit.id === id)) {
          return [repo, `error: the branch '${name}' is not fully merged`];
        }
        return [{ ...repo, branches: without(repo.branches, name) }, `Deleted branch ${name} (was ${id}).`];
      }
      if (repo.branches[name]) return [repo, `fatal: a branch named '${name}' already exists`];
      const id = repo.branches[repo.head];
      return id ? [{ ...repo, branches: { ...repo.branches, [name]: id } }, ""] : [repo, `fatal: not a valid object name: '${repo.head}'`];
    }
    case "switch":
      return switchTo(repo, names[0], rest.includes("-c"));
    case "checkout":
      return switchTo(repo, names[0], rest.includes("-b"));
    case "merge":
      return mergeIn(repo, names[0]);
    case "remote":
      if (names[0] === "add" && names[2]) {
        return repo.remote ? [repo, "error: remote origin already exists."] : [{ ...repo, remote: names[2] }, ""];
      }
      return [repo, repo.remote ? (rest.includes("-v") ? `origin  ${repo.remote}` : "origin") : ""];
    case "push": {
      if (!repo.remote) return [repo, "fatal: No configured push destination.\nFirst: git remote add origin <address>"];
      const branch = names[1] ?? repo.head;
      const id = repo.branches[branch];
      if (!id) return [repo, `error: src refspec ${branch} does not match any`];
      const follow = rest.includes("-u") || rest.includes("--set-upstream");
      if (!names[1] && !repo.upstream.includes(branch)) {
        return [repo, `fatal: The current branch ${branch} has no upstream branch.\nUse: git push -u origin ${branch}`];
      }
      if (repo.server[branch] === id) return [repo, "Everything up-to-date"];
      if (repo.server[branch] && !history(repo, id).some((commit) => commit.id === repo.server[branch])) {
        return [repo, "! [rejected] The server has commits that you don't have.\nFirst: git pull"];
      }
      return [
        { ...repo, server: { ...repo.server, [branch]: id }, upstream: follow ? [...new Set([...repo.upstream, branch])] : repo.upstream },
        `To ${repo.remote}\n * ${branch} -> ${branch}`,
      ];
    }
    case "pull": {
      const id = repo.server[repo.head];
      if (!repo.remote || !id) return [repo, "There is nothing to pull yet."];
      const [next, output] = mergeIn({ ...repo, branches: { ...repo.branches, "origin/main": id } }, "origin/main");
      return [{ ...next, branches: without(next.branches, "origin/main") }, output];
    }
    default:
      return [repo, `git: '${command}' is not a git command here. Try: git status`];
  }
}

export function type(repo: Repo, line: string): Answer {
  const [name, ...args] = words(line.trim());
  if (!name) return [repo, ""];
  const redirect = args.findIndex((word) => word === ">" || word === ">>");

  switch (name) {
    case "git": {
      const [next, output] = git(repo, args);
      return [{ ...next, used: [...next.used, args[0] ?? ""] }, output];
    }
    case "ls":
      return [repo, Object.keys(repo.files).filter((file) => !file.startsWith(".") || args.some((word) => word.startsWith("-a"))).sort().join("  ")];
    case "cat":
      return [repo, repo.files[args[0] ?? ""] ?? `cat: ${args[0] ?? ""}: No such file or directory`];
    case "touch":
      return args[0] ? [{ ...repo, files: { ...repo.files, [args[0]]: repo.files[args[0]] ?? "" } }, ""] : [repo, "touch: write the name of a file"];
    case "rm":
      return repo.files[args[0] ?? ""] === undefined
        ? [repo, `rm: ${args[0] ?? ""}: No such file or directory`]
        : [{ ...repo, files: without(repo.files, args[0]!) }, ""];
    case "echo": {
      if (redirect < 0) return [repo, args.join(" ")];
      const text = args.slice(0, redirect).join(" ");
      const file = args[redirect + 1];
      if (!file) return [repo, "bash: write the name of a file after >"];
      const old = repo.files[file];
      return [{ ...repo, files: { ...repo.files, [file]: args[redirect] === ">>" && old ? `${old}\n${text}` : text } }, ""];
    }
    // Only for preparing a task: somebody else changes a file on the server.
    case "teammate": {
      const parent = repo.commits[repo.server.main ?? ""];
      if (!parent) return [repo, "teammate: command not found"];
      const [file, text, message] = args as [string, string, string];
      const id = hash(`${parent.id}${message}${text}`);
      const commit = { id, parents: [parent.id], message, tree: { ...parent.tree, [file]: text } };
      return [{ ...repo, commits: { ...repo.commits, [id]: commit }, server: { ...repo.server, main: id } }, ""];
    }
    default:
      return [repo, `${name}: command not found`];
  }
}

export const play = (lines: readonly string[], start: Repo = EMPTY_REPO) => lines.reduce((repo, line) => type(repo, line)[0], start);

export function reached(repo: Repo, goal: GitGoal): boolean {
  const list = history(repo, repo.branches[repo.head]);
  if ("repo" in goal) return repo.inited;
  if ("commits" in goal) return list.length >= goal.commits;
  if ("message" in goal) return list.some(({ message }) => message === goal.message);
  if ("branch" in goal) return repo.branches[goal.branch] !== undefined;
  if ("noBranch" in goal) return repo.branches[goal.noBranch] === undefined;
  if ("on" in goal) return repo.head === goal.on;
  if ("saved" in goal) return (tree(repo)[goal.saved[0]] ?? null) === goal.saved[1];
  if ("staged" in goal) return stagedOf(repo).some(({ file }) => file === goal.staged);
  if ("notStaged" in goal) return repo.files[goal.notStaged] !== undefined && !stagedOf(repo).some(({ file }) => file === goal.notStaged);
  if ("clean" in goal) return repo.inited && !isDirty(repo) && !untrackedOf(repo).length && !repo.merging;
  if ("merged" in goal) return list.some(({ id }) => id === repo.branches[goal.merged]);
  if ("pushed" in goal) return repo.branches[goal.pushed] !== undefined && repo.server[goal.pushed] === repo.branches[goal.pushed];
  return repo.used.includes(goal.used);
}
