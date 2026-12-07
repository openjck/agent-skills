#!/usr/bin/env node

// Tag every commit where the version of the plugin or of a skill changes.
//
// The script walks the history of the main branch from oldest to newest, no
// matter which branch is checked out, so only commits in main are tagged.
// Whenever the version in plugin.json or in a skill's SKILL.md differs from the
// version in the previous commit that touched it, that commit is tagged. Tags
// that already exist are left alone, so the script can be run at any time, as
// often as you like.
//
// Tags are named and annotated like this:
//
//   Plugin:  v1.0.0               "[plugin] v1.0.0"
//   Skill:   create-ics-v0.5.1    "[create-ics] v0.5.1"
//
// Each tag is dated with its commit's date, not the time the script was run.
//
// The repository defaults to the one this script is in. Another repository with
// the same layout (a plugin.json and a skills/ directory) can tag its own
// versions with this script by passing its own directory, e.g., when it
// includes this repository as a Git submodule.
//
// Usage:
//   ./bin/tag-versions.js [--dry-run] [REPO_DIR]
//
// Options:
//   --dry-run  Print the tags that would be created without creating them.

import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const positional = args.filter((arg) => !arg.startsWith("--"));
const repoRoot =
  positional.length > 0
    ? resolve(positional[0])
    : join(dirname(fileURLToPath(import.meta.url)), "..");

function git(args, options = {}) {
  return execFileSync("git", args, {
    cwd: repoRoot,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    ...options,
  }).trimEnd();
}

// Return the contents of a file in a commit, or null if it doesn't exist there.
function readFile(commit, path) {
  try {
    return git(["show", `${commit}:${path}`]);
  } catch {
    return null;
  }
}

function pluginVersion(commit) {
  const contents = readFile(commit, "plugin.json");
  if (contents === null) return null;
  return JSON.parse(contents).version ?? null;
}

// Read the version from a skill's YAML frontmatter, where it lives under
// metadata (e.g., `  version: "0.5.1"`).
function skillVersion(commit, skill) {
  const contents = readFile(commit, `skills/${skill}/SKILL.md`);
  if (contents === null) return null;
  const frontmatter = contents.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  return (
    frontmatter.match(/^\s*version:\s*["']?([^"'\s]+)["']?\s*$/m)?.[1] ?? null
  );
}

function skillsIn(commit) {
  const output = git(["ls-tree", "--name-only", `${commit}:skills`], {
    stdio: ["ignore", "pipe", "ignore"],
  });
  return output === "" ? [] : output.split("\n");
}

const branch = "refs/heads/main";

// Only commits that touch a version-bearing file can change a version.
const commits = git([
  "log",
  "--reverse",
  "--format=%H",
  branch,
  "--",
  "plugin.json",
  "skills/*/SKILL.md",
])
  .split("\n")
  .filter(Boolean);

const existingTags = new Set(git(["tag", "--list"]).split("\n"));
const lastVersions = new Map();
let created = 0;

function tagIfChanged(commit, key, version, tagName, message) {
  if (version === null || version === lastVersions.get(key)) return;
  lastVersions.set(key, version);

  if (existingTags.has(tagName)) return;
  existingTags.add(tagName);
  created++;

  const shortCommit = commit.slice(0, 7);
  if (dryRun) {
    console.log(`Would tag ${shortCommit} as ${tagName}`);
    return;
  }

  const commitDate = git(["show", "--no-patch", "--format=%cI", commit]);
  git(["tag", "--annotate", tagName, commit, "--message", message], {
    env: { ...process.env, GIT_COMMITTER_DATE: commitDate },
  });
  console.log(`Tagged ${shortCommit} as ${tagName}`);
}

for (const commit of commits) {
  const version = pluginVersion(commit);
  tagIfChanged(
    commit,
    "plugin",
    version,
    `v${version}`,
    `[plugin] v${version}`,
  );

  for (const skill of skillsIn(commit)) {
    const version = skillVersion(commit, skill);
    tagIfChanged(
      commit,
      `skill:${skill}`,
      version,
      `${skill}-v${version}`,
      `[${skill}] v${version}`,
    );
  }
}

if (created === 0) console.log("All versions are already tagged.");
