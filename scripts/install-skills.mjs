#!/usr/bin/env node
/**
 * Installe les skills de skills-lock.json (specs, cahier des charges, tokens) dans .claude/skills/, aux
 * versions épinglées (champ ref). Les skills ne sont pas versionnés dans ce dépôt : ce script les récupère au premier
 * besoin, puis seulement quand le lock change. Sans rien à faire, il ne dit rien (il précède make specs et make tokens).
 *
 * Usage : node scripts/install-skills.mjs [--force]
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const LOCK = path.join(ROOT, 'skills-lock.json');
const SKILLS_DIR = path.join(ROOT, '.claude/skills');
// Empreinte de chaque skill installé, pour savoir s'il correspond encore au lock.
const STAMP = path.join(SKILLS_DIR, '.installed.json');
// Version du CLI figée, comme les dépendances du dépôt.
const CLI = 'skills@1.7.6';

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const lock = readJson(LOCK);
const installed = existsSync(STAMP) ? readJson(STAMP) : {};
const force = process.argv.includes('--force');

const pending = Object.entries(lock.skills).filter(([name, entry]) => {
  if (!entry.ref) {
    console.error(`skills-lock.json: "${name}" has no ref. Pin it to a commit of ${entry.source}.`);
    process.exit(1);
  }
  return force || !existsSync(path.join(SKILLS_DIR, name, 'SKILL.md')) || installed[name] !== entry.computedHash;
});
if (pending.length === 0) process.exit(0);

// Un appel du CLI par source et par version.
const groups = new Map();
for (const [name, entry] of pending) {
  const source = `${entry.source}#${entry.ref}`;
  groups.set(source, [...(groups.get(source) ?? []), name]);
}
for (const [source, names] of groups) {
  console.log(`Installing ${names.join(', ')} from ${source} into .claude/skills/`);
  execFileSync('npx', ['-y', CLI, 'add', source, '--skill', ...names, '-a', 'claude-code', '-y', '--copy'], {
    cwd: ROOT,
    stdio: 'inherit',
  });
}

// Le CLI réécrit le lock avec l'empreinte des fichiers reçus : un écart veut dire que la ref ne donne pas la version
// attendue.
const updated = readJson(LOCK);
for (const [name] of pending) {
  const expected = lock.skills[name].computedHash;
  const actual = updated.skills[name]?.computedHash;
  if (actual !== expected) {
    console.error(`${name}: installed files differ from skills-lock.json (hash ${actual}, expected ${expected}).`);
    process.exitCode = 1;
  }
  installed[name] = actual;
}
writeFileSync(STAMP, `${JSON.stringify(installed, null, 2)}\n`);
