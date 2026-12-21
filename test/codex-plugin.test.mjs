import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';
import test from 'node:test';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = (path) => readFileSync(join(root, path), 'utf8');
const json = (path) => JSON.parse(read(path));

test('both hosts install the same advisor release from this repository', () => {
  const catalog = json('.agents/plugins/marketplace.json');
  const claude = json('.claude-plugin/plugin.json');
  const codex = json('.codex-plugin/plugin.json');
  assert.equal(codex.name, claude.name);
  assert.equal(codex.version, claude.version);
  assert.equal(catalog.name, claude.name);
  const entries = catalog.plugins.filter(p => p.name === codex.name);
  assert.equal(entries.length, 1);
  assert.deepEqual(entries[0].source, { source: 'local', path: './' });
  assert.equal(entries[0].policy.installation, 'AVAILABLE');
  assert.ok(read('README.md').includes(`codex plugin add ${codex.name}@${catalog.name}`));
});

test('Codex exposes only the explicit initializer and resolves the shared helper', () => {
  const { name, skills } = json('.codex-plugin/plugin.json');
  const skill = join(skills, 'advisor-init');
  const body = read(join(skill, 'SKILL.md'));
  assert.match(body, /^name: advisor-init$/m);
  assert.match(read(join(skill, 'agents/openai.yaml')), /allow_implicit_invocation: false/);
  assert.ok(read('README.md').includes(`$${name}:advisor-init`));
  const [, helper] = body.match(/`([./]+bin\/init\.mjs)`/);
  assert.equal(resolve(root, skill, helper), join(root, 'bin/init.mjs'));
  assert.match(read('commands/init.md'), /bin\/init\.mjs/);
});
