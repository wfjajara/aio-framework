'use strict';

/**
 * GHCLI-001a — `aiox github inventory` with a mocked `gh` runner.
 * No network: the runner is injected and answers from fixtures keyed by argv.
 */

const fs = require('fs');
const os = require('os');
const path = require('path');

const { createCollector } = require('../../../.aiox-core/core/github-audit/collector');
const { run, parseArgs } = require('../../../.aiox-core/core/github-audit/cli');

const NOW = new Date('2026-12-10T00:00:00.000Z');

function repoFixture(i, overrides = {}) {
  const day = String((i % 28) + 1).padStart(2, '0');
  return {
    id: i,
    name: `repo-${i}`,
    full_name: `wfjajara/repo-${i}`,
    html_url: `https://github.com/wfjajara/repo-${i}`,
    description: null,
    homepage: null,
    private: true,
    fork: false,
    archived: false,
    disabled: false,
    language: 'JavaScript',
    default_branch: 'main',
    topics: [],
    license: null,
    owner: { login: 'wfjajara', type: 'User', html_url: 'https://github.com/wfjajara' },
    permissions: { admin: true, pull: true },
    created_at: '2026-01-01T00:00:00Z',
    updated_at: `2026-12-${day}T00:00:00Z`,
    pushed_at: '2026-12-01T00:00:00Z',
    size: 100 + i,
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    open_issues_count: 0,
    has_issues: true,
    has_wiki: false,
    has_projects: true,
    has_discussions: false,
    has_pages: false,
    mirror_url: null,
    some_unmapped_field: 'must-not-leak-into-slim-output',
    ...overrides,
  };
}

function makeRunner({ pages = [], authOk = true, versionOk = true } = {}) {
  const calls = [];
  const runner = async (args) => {
    const key = args.join(' ');
    calls.push(key);
    if (key === '--version') {
      return versionOk
        ? { status: 0, stdout: 'gh version 2.0.0', stderr: '' }
        : { status: 1, stdout: '', stderr: 'gh: command not found' };
    }
    if (key === 'auth status') {
      return authOk
        ? { status: 0, stdout: '', stderr: '' }
        : { status: 1, stdout: '', stderr: 'You are not logged into any GitHub hosts' };
    }
    if (key === 'api user') {
      return {
        status: 0,
        stdout: JSON.stringify({ login: 'wfjajara', name: 'Test User', type: 'User', html_url: 'https://github.com/wfjajara', public_repos: 0, created_at: '2026-01-01T00:00:00Z', secret_junk: 'x' }),
        stderr: '',
      };
    }
    if (key === 'api user/orgs' || key === 'api user/memberships/orgs') {
      return { status: 0, stdout: '[]', stderr: '' };
    }
    if (key === 'api rate_limit') {
      return { status: 0, stdout: JSON.stringify({ resources: { core: { limit: 5000, remaining: 4990, used: 10 } } }), stderr: '' };
    }
    if (key.startsWith('api user/repos?')) {
      const page = Number(new URLSearchParams(key.slice('api user/repos?'.length)).get('page') || 1);
      const items = pages[page - 1] || [];
      return { status: 0, stdout: JSON.stringify(items), stderr: '' };
    }
    return { status: 404, stdout: JSON.stringify({ message: 'Not Found' }), stderr: 'gh: Not Found (HTTP 404)' };
  };
  runner.calls = calls;
  return runner;
}

function missingGhRunner() {
  return async () => {
    const err = new Error('spawn gh ENOENT');
    err.code = 'ENOENT';
    throw err;
  };
}

function capture() {
  const lines = [];
  return { lines, write: (line) => lines.push(String(line)), text: () => lines.join('\n') };
}

describe('github-audit collector (inventory)', () => {
  test('paginates repositories until a short page and slims fields', async () => {
    const page1 = Array.from({ length: 100 }, (_, i) => repoFixture(i + 1));
    const page2 = [repoFixture(101, { language: null, default_branch: 'master' })];
    const collector = createCollector(makeRunner({ pages: [page1, page2] }));

    const data = await collector.collectInventory({});

    expect(data.repos).toHaveLength(101);
    expect(data.repos[0].full_name).toBe('wfjajara/repo-1');
    expect(data.repos[0]).not.toHaveProperty('some_unmapped_field');
    expect(data.repos[0]).not.toHaveProperty('mirror_url');
    expect(data.user).toEqual(expect.objectContaining({ login: 'wfjajara' }));
    expect(data.user).not.toHaveProperty('secret_junk');
  });

  test('respects --limit without fetching further pages', async () => {
    const page1 = Array.from({ length: 100 }, (_, i) => repoFixture(i + 1));
    const runner = makeRunner({ pages: [page1, [repoFixture(101)]] });
    const collector = createCollector(runner);

    const data = await collector.collectInventory({ limit: 3 });

    expect(data.repos).toHaveLength(3);
    expect(runner.calls.some((c) => c.includes('page=2'))).toBe(false);
  });
});

describe('aiox github inventory CLI', () => {
  let outDir;
  beforeEach(() => {
    outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'aiox-github-inventory-'));
  });
  afterEach(() => {
    fs.rmSync(outDir, { recursive: true, force: true });
  });

  test('writes md+json artifacts and exits 0', async () => {
    const repos = [repoFixture(2, { updated_at: '2026-12-02T00:00:00Z' }), repoFixture(1, { updated_at: '2026-12-05T00:00:00Z' })];
    const runner = makeRunner({ pages: [repos] });
    const stdout = capture();
    const stderr = capture();

    const code = await run(['inventory', '--out', outDir], { runner, now: () => NOW, stdout: stdout.write, stderr: stderr.write });

    expect(code).toBe(0);
    const mdPath = path.join(outDir, 'github-inventory-2026-12-10.md');
    const jsonPath = path.join(outDir, 'github-inventory-2026-12-10.json');
    expect(fs.existsSync(mdPath)).toBe(true);
    expect(fs.existsSync(jsonPath)).toBe(true);
    const md = fs.readFileSync(mdPath, 'utf8');
    expect(md).toContain('wfjajara/repo-1');
    // deterministic ordering: newest updated_at first in the table
    expect(md.indexOf('repo-1')).toBeLessThan(md.indexOf('repo-2'));
    const doc = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
    expect(doc.repos).toHaveLength(2);
    expect(doc.generated_at_utc).toBe('2026-12-10T00:00:00.000Z');
    expect(stdout.text()).toContain('2 repositories');
  });

  test('exits 2 when gh binary is missing', async () => {
    const stderr = capture();
    const code = await run(['inventory', '--out', outDir], { runner: missingGhRunner(), now: () => NOW, stdout: capture().write, stderr: stderr.write });
    expect(code).toBe(2);
    expect(stderr.text()).toContain('not found in PATH');
    expect(fs.existsSync(path.join(outDir, 'github-inventory-2026-12-10.json'))).toBe(false);
  });

  test('exits 2 when gh is not authenticated', async () => {
    const stderr = capture();
    const code = await run(['inventory', '--out', outDir], { runner: makeRunner({ authOk: false }), now: () => NOW, stdout: capture().write, stderr: stderr.write });
    expect(code).toBe(2);
    expect(stderr.text()).toContain('gh auth login');
  });

  test('exits 2 on usage errors (conflicting flags, unknown subcommand)', async () => {
    const stderr = capture();
    const deps = { runner: makeRunner({}), now: () => NOW, stdout: capture().write, stderr: stderr.write };
    await expect(run(['inventory', '--org', 'acme', '--user', 'me'], deps)).resolves.toBe(2);
    await expect(run(['frobnicate'], deps)).resolves.toBe(2);
    expect(stderr.text()).toContain('mutually exclusive');
  });

  test('audit subcommand dispatches to the audit implementation (GHCLI-001b)', async () => {
    const stderr = capture();
    // Inventory-only mock: audit probes 404 into tolerated findings (<= medium),
    // so with the default --fail-on high the run exits 0 and no slice-boundary error is printed.
    const code = await run(['audit', '--out', outDir], { runner: makeRunner({}), now: () => NOW, stdout: capture().write, stderr: stderr.write });
    expect(code).toBe(0);
    expect(stderr.text()).not.toContain('GHCLI-001b');
  });

  test('parseArgs defaults and --user me consumption', () => {
    expect(parseArgs(['inventory']).out).toContain('docs');
    expect(parseArgs(['inventory', '--user', 'me']).userMe).toBe(true);
    expect(parseArgs(['inventory', '--limit', '5']).limit).toBe(5);
    expect(() => parseArgs(['inventory', '--format', 'yaml'])).toThrow(/--format/);
  });
});

describe('github-audit pagination cap (MNT-001)', () => {
  function infinitePagesRunner({ emptyAfterCap }) {
    const base = makeRunner({});
    return async (args) => {
      const key = args.join(' ');
      if (key.startsWith('api user/repos?')) {
        const page = Number(new URLSearchParams(key.slice('api user/repos?'.length)).get('page') || 1);
        if (emptyAfterCap && page > 200) return { status: 0, stdout: '[]', stderr: '' };
        const items = Array.from({ length: 100 }, (_, i) => repoFixture((page - 1) * 100 + i + 1));
        return { status: 0, stdout: JSON.stringify(items), stderr: '' };
      }
      return base(args);
    };
  }

  test('surfaces truncation in errors when pages continue past MAX_PAGES', async () => {
    const collector = createCollector(infinitePagesRunner({ emptyAfterCap: false }));
    const data = await collector.collectInventory({});
    expect(data.repos).toHaveLength(20000);
    expect(data.errors.some((e) => /truncated at MAX_PAGES=200/.test(e.message))).toBe(true);
  });

  test('exactly at cap with empty probe page is not truncated', async () => {
    const collector = createCollector(infinitePagesRunner({ emptyAfterCap: true }));
    const data = await collector.collectInventory({});
    expect(data.repos).toHaveLength(20000);
    expect(data.errors.some((e) => /truncated/.test(e.message))).toBe(false);
  });
});
