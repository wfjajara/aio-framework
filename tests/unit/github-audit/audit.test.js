'use strict';

/**
 * GHCLI-001b — `aiox github audit` with a mocked `gh` runner.
 * Covers classification rules, redaction, cursor pagination, deep mode,
 * exit codes 1/3, and the org-mode collector path (TEST-001 gaps from 1a).
 */

const fs = require('fs');
const os = require('os');
const path = require('path');

const { createCollector } = require('../../../.aiox-core/core/github-audit/collector');
const { run } = require('../../../.aiox-core/core/github-audit/cli');
const { redactUrl, redactDeep } = require('../../../.aiox-core/core/github-audit/redact');
const { analyzeWorkflowContent, buildFindings } = require('../../../.aiox-core/core/github-audit/rules');

const NOW = new Date('2026-12-10T00:00:00.000Z');
const WEBHOOK_UUID = '916907ac-8c58-4344-9574-ae2f82e03025';
const VARIABLE_VALUE = 'should-not-appear-xyz';

function repoFixture(i, overrides = {}) {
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
    updated_at: '2026-12-05T00:00:00Z',
    pushed_at: '2026-12-01T00:00:00Z',
    size: 100 + i,
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    open_issues_count: 1,
    has_issues: true,
    has_wiki: false,
    has_projects: true,
    has_discussions: false,
    has_pages: false,
    allow_forking: true,
    allow_merge_commit: true,
    allow_squash_merge: true,
    allow_rebase_merge: true,
    delete_branch_on_merge: true,
    web_commit_signoff_required: false,
    is_template: false,
    ...overrides,
  };
}

const WORKFLOW_FIXTURE = [
  'name: Fixture',
  'on:',
  '  pull_request_target:',
  'permissions: write-all',
  'jobs:',
  '  x:',
  '    runs-on: ubuntu-latest',
  '    steps:',
  '      - uses: actions/checkout@v6',
  '        with:',
  '          ref: ${{ github.head_ref }}',
  '      - run: npm ci',
  '      - uses: evil/action@main',
  '      - run: curl -fsSL https://example.com/install.sh | bash',
  '',
].join('\n');

function depAlert(number, severity, pkg) {
  return {
    number,
    security_advisory: { severity },
    dependency: { package: { ecosystem: 'npm', name: pkg } },
    state: 'open',
    created_at: '2026-12-01T00:00:00Z',
    html_url: `https://github.com/wfjajara/repo-1/security/dependabot/${number}`,
  };
}

function httpError(status, message) {
  return { status: 1, stdout: JSON.stringify({ message }), stderr: `gh: ${message} (HTTP ${status})` };
}

function makeRunner({ critical = true, reposFail = false, orgMode = false } = {}) {
  const calls = [];
  const runner = async (args) => {
    const key = args.join(' ');
    calls.push(key);
    if (key === '--version') return { status: 0, stdout: 'gh version 2.0.0', stderr: '' };
    if (key === 'auth status') return { status: 0, stdout: '', stderr: '' };

    // Raw workflow content (deep static analysis)
    if (args.includes('-H')) return { status: 0, stdout: WORKFLOW_FIXTURE, stderr: '' };

    // Dependabot cursor pagination (-i includes headers)
    if (key.includes('/dependabot/alerts')) {
      const alerts = critical
        ? [depAlert(1, 'critical', 'cross-spawn'), depAlert(2, 'high', 'undici'), depAlert(3, 'medium', 'tar')]
        : [depAlert(1, 'medium', 'tar')];
      // CRLF header separation mirrors real `gh -i` output on Windows.
      if (key.includes('after=cursor2')) {
        return { status: 0, stdout: `HTTP/2.0 200 OK\r\n\r\n${JSON.stringify(alerts.slice(2))}`, stderr: '' };
      }
      const next = 'https://api.github.com/repositories/1/dependabot/alerts?state=open&per_page=100&after=cursor2';
      if (critical) {
        return { status: 0, stdout: `HTTP/2.0 200 OK\r\nLink: <${next}>; rel="next"\r\n\r\n${JSON.stringify(alerts.slice(0, 2))}`, stderr: '' };
      }
      return { status: 0, stdout: `HTTP/2.0 200 OK\r\n\r\n${JSON.stringify(alerts)}`, stderr: '' };
    }

    if (key.includes('/branches/') && key.includes('/protection')) return httpError(403, 'Upgrade to GitHub Pro or make this repository public to enable this feature.');
    if (key.includes('/rulesets')) return httpError(403, 'Upgrade to GitHub Pro or make this repository public to enable this feature.');
    if (key.includes('/vulnerability-alerts')) return httpError(404, 'Vulnerability alerts are disabled.');
    if (key.includes('/automated-security-fixes')) return { status: 0, stdout: '', stderr: '' };
    if (key.includes('/dependency-graph/sbom')) return httpError(404, 'Not Found');
    if (key.includes('/secret-scanning/alerts')) return httpError(404, 'Secret scanning is disabled on this repository.');
    if (key.includes('/code-scanning/alerts')) return httpError(403, 'Code scanning is not enabled for this repository.');
    if (key === 'api repos/wfjajara/repo-1/actions/permissions/workflow') {
      return { status: 0, stdout: JSON.stringify({ default_workflow_permissions: 'read', can_approve_pull_request_reviews: false }), stderr: '' };
    }
    if (key.includes('/actions/permissions')) {
      return { status: 0, stdout: JSON.stringify({ enabled: true, allowed_actions: 'all', sha_pinning_required: false }), stderr: '' };
    }
    if (key.includes('/actions/secrets')) {
      return { status: 0, stdout: JSON.stringify({ total_count: 2, secrets: [{ name: 'PROD_TOKEN' }, { name: 'NOTION_TOKEN' }] }), stderr: '' };
    }
    if (key.includes('/actions/variables')) {
      return { status: 0, stdout: JSON.stringify({ total_count: 1, variables: [{ name: 'PUBLIC_FLAG', value: VARIABLE_VALUE }] }), stderr: '' };
    }
    if (key.includes('/environments/')) {
      return { status: 0, stdout: JSON.stringify({ name: 'Production', protection_rules: [], deployment_branch_policy: null, can_admins_bypass: true }), stderr: '' };
    }
    if (key.includes('/environments')) {
      return { status: 0, stdout: JSON.stringify({ total_count: 1, environments: [{ name: 'Production' }] }), stderr: '' };
    }
    if (key.includes('/hooks')) {
      return {
        status: 0,
        stdout: JSON.stringify([{
          id: 9, name: 'web', active: true, events: ['push'],
          config: { url: `https://signal.example.com/v1/webhooks/${WEBHOOK_UUID}`, insecure_ssl: '0' },
          last_response: { status: 'unused' }, created_at: '2026-11-30T00:00:00Z', updated_at: '2026-11-30T00:00:00Z',
        }]),
        stderr: '',
      };
    }
    if (key.includes('/keys?')) return { status: 0, stdout: '[]', stderr: '' };
    if (key.includes('/license')) return httpError(404, 'Not Found');
    if (key.includes('/community/profile')) {
      return {
        status: 0,
        stdout: JSON.stringify({
          health_percentage: 14,
          files: {
            readme: { exists: true }, license: { exists: false }, code_of_conduct: { exists: false },
            contributing: { exists: false }, issue_template: { exists: false }, pull_request_template: { exists: false },
            security_policy: { exists: false }, codeowners: { exists: false },
          },
        }),
        stderr: '',
      };
    }
    if (key.includes('/contents/.github')) return httpError(404, 'Not Found');
    if (key.includes('/contents?')) {
      return { status: 0, stdout: JSON.stringify([{ name: 'README.md', type: 'file' }, { name: 'package.json', type: 'file' }]), stderr: '' };
    }
    if (key.includes('/collaborators?')) {
      return { status: 0, stdout: JSON.stringify([{ login: 'wfjajara', type: 'User', permissions: { admin: true, pull: true } }]), stderr: '' };
    }
    if (key.includes('/teams?')) return httpError(404, 'Not Found');
    if (key.includes('/invitations?')) return { status: 0, stdout: '[]', stderr: '' };
    if (key.includes('/check-runs?')) {
      return { status: 0, stdout: JSON.stringify({ total_count: 1, check_runs: [{ name: 'unit-tests', status: 'completed', conclusion: 'failure' }] }), stderr: '' };
    }
    if (/\/pulls\/\d+$/.test(key)) {
      return {
        status: 0,
        stdout: JSON.stringify({
          mergeable: false, mergeable_state: 'unstable', additions: 10, deletions: 2, changed_files: 1, commits: 1,
          requested_reviewers: [], head: { ref: 'feat/x', sha: 'abc123' }, base: { ref: 'main' },
        }),
        stderr: '',
      };
    }
    if (key.includes('/pulls?state=open')) {
      return {
        status: 0,
        stdout: JSON.stringify([{
          number: 7, title: 'Draft change', draft: true, html_url: 'https://github.com/wfjajara/repo-1/pull/7',
          created_at: '2026-09-08T00:00:00Z', updated_at: '2026-12-01T00:00:00Z',
          user: { login: 'wfjajara' }, head: { ref: 'feat/x', sha: 'abc123' }, base: { ref: 'main' }, labels: [],
        }]),
        stderr: '',
      };
    }
    if (/\/commits\/[a-z0-9]+$/.test(key)) {
      const sha = key.split('/').pop();
      const date = sha === 'oldsha' ? '2026-09-01T00:00:00Z' : '2026-12-09T00:00:00Z';
      return { status: 0, stdout: JSON.stringify({ commit: { committer: { date } } }), stderr: '' };
    }
    if (key.includes('/branches?')) {
      const page = Number(new URLSearchParams(key.split('?')[1] || '').get('page') || 1);
      const items = page === 1
        ? [
          { name: 'main', protected: false, commit: { sha: 'mainsha' } },
          { name: 'old-branch', protected: false, commit: { sha: 'oldsha' } },
        ]
        : [];
      return { status: 0, stdout: JSON.stringify(items), stderr: '' };
    }
    if (key.includes('/issues?state=open')) {
      return {
        status: 0,
        stdout: JSON.stringify([
          { number: 8, title: 'Real issue', html_url: 'https://github.com/wfjajara/repo-1/issues/8', created_at: '2026-12-01T00:00:00Z', updated_at: '2026-12-01T00:00:00Z', user: { login: 'wfjajara' }, labels: [] },
          { number: 9, title: 'PR shaped as issue', pull_request: { url: 'https://api.github.com/x' }, created_at: '2026-12-01T00:00:00Z', updated_at: '2026-12-01T00:00:00Z', user: { login: 'wfjajara' }, labels: [] },
        ]),
        stderr: '',
      };
    }
    if (key.startsWith('api search/issues?')) {
      return { status: 0, stdout: JSON.stringify({ total_count: 0, items: [] }), stderr: '' };
    }
    if (key.includes('/actions/runs?')) {
      return {
        status: 0,
        stdout: JSON.stringify({
          total_count: 2,
          workflow_runs: [
            { name: 'CI', conclusion: 'success', status: 'completed', head_branch: 'main', event: 'push', created_at: '2026-12-01T00:00:00Z', html_url: 'https://example.com/runs/1' },
            { name: 'Deploy', conclusion: 'failure', status: 'completed', head_branch: 'main', event: 'push', created_at: '2026-12-01T00:00:00Z', html_url: 'https://example.com/runs/2' },
          ],
        }),
        stderr: '',
      };
    }
    if (key.includes('/actions/workflows?')) {
      return { status: 0, stdout: JSON.stringify({ total_count: 1, workflows: [{ name: 'CI', path: '.github/workflows/ci.yml', state: 'active' }] }), stderr: '' };
    }
    if (key === 'api rate_limit') {
      return { status: 0, stdout: JSON.stringify({ resources: { core: { limit: 5000, remaining: 4990, used: 10 } } }), stderr: '' };
    }
    if (key.startsWith('api orgs/acme/repos?')) {
      const page = Number(new URLSearchParams(key.split('?')[1] || '').get('page') || 1);
      return { status: 0, stdout: JSON.stringify(page === 1 ? [repoFixture(1)] : []), stderr: '' };
    }
    if (key.startsWith('api user/repos?')) {
      if (reposFail) return httpError(403, 'API rate limit exceeded');
      const page = Number(new URLSearchParams(key.slice('api user/repos?'.length)).get('page') || 1);
      return { status: 0, stdout: JSON.stringify(page === 1 ? [repoFixture(1)] : []), stderr: '' };
    }
    if (key === 'api user') {
      return { status: 0, stdout: JSON.stringify({ login: 'wfjajara', name: 'Test', type: 'User', html_url: 'https://github.com/wfjajara' }), stderr: '' };
    }
    if (key === 'api user/orgs' || key === 'api user/memberships/orgs') return { status: 0, stdout: orgMode ? JSON.stringify([{ login: 'acme', html_url: 'https://github.com/acme' }]) : '[]', stderr: '' };
    return httpError(404, 'Not Found');
  };
  runner.calls = calls;
  return runner;
}

function capture() {
  const lines = [];
  return { lines, write: (line) => lines.push(String(line)), text: () => lines.join('\n') };
}

describe('redact', () => {
  test('redacts token-like URL path segments and secret query keys', () => {
    expect(redactUrl(`https://signal.example.com/v1/webhooks/${WEBHOOK_UUID}`)).toBe('https://signal.example.com/v1/webhooks/***REDACTED***');
    const withToken = redactUrl('https://example.com/path/readme?token=abc');
    expect(withToken).toContain('REDACTED');
    expect(withToken).not.toContain('token=abc');
    expect(redactUrl('https://example.com/a/b')).toBe('https://example.com/a/b');
  });

  test('deep-redacts secret-like keys at any depth', () => {
    const out = redactDeep({ config: { url: 'https://x.io/hook', secret: 'shh', nested: [{ password: 'p' }] } });
    expect(out.config.secret).toBe('***REDACTED***');
    expect(out.config.nested[0].password).toBe('***REDACTED***');
    expect(out.config.url).toBe('https://x.io/hook');
  });
});

describe('static workflow analysis', () => {
  test('flags pull_request_target + head checkout, write-all, curl|sh and mutable refs', () => {
    const result = analyzeWorkflowContent(WORKFLOW_FIXTURE, '.github/workflows/fixture.yml');
    const types = result.findings.map((f) => f.type);
    expect(types).toContain('pull_request_target');
    expect(types).toContain('pr_head_in_run_or_checkout_ctx');
    expect(types).toContain('permissions_write_all');
    expect(types).toContain('curl_pipe_shell');
    expect(result.findings.some((f) => f.type === 'mutable_ref' && f.severity_hint === 'MEDIUM')).toBe(true);
    expect(result.findings.some((f) => f.evidence === 'actions/checkout@v6')).toBe(false);
  });
});

describe('collector audit mode', () => {
  test('org mode lists org repos', async () => {
    const collector = createCollector(makeRunner({ orgMode: true }));
    const data = await collector.collectInventory({ org: 'acme' });
    expect(data.repos).toHaveLength(1);
    expect(data.repos[0].full_name).toBe('wfjajara/repo-1');
  });
});

describe('aiox github audit CLI', () => {
  let outDir;
  beforeEach(() => {
    outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'aiox-github-audit-'));
  });
  afterEach(() => {
    fs.rmSync(outDir, { recursive: true, force: true });
  });

  test('exit 1 on critical findings; findings classified; no secret values or webhook tokens in artifacts', async () => {
    const stdout = capture();
    const stderr = capture();
    const code = await run(['audit', '--out', outDir], { runner: makeRunner({ critical: true }), now: () => NOW, stdout: stdout.write, stderr: stderr.write });
    expect(code).toBe(1);

    const jsonPath = path.join(outDir, 'github-audit-2026-12-10.json');
    const mdPath = path.join(outDir, 'github-audit-2026-12-10.md');
    expect(fs.existsSync(jsonPath)).toBe(true);
    expect(fs.existsSync(mdPath)).toBe(true);
    const jsonText = fs.readFileSync(jsonPath, 'utf8');
    const mdText = fs.readFileSync(mdPath, 'utf8');
    expect(jsonText).not.toContain(VARIABLE_VALUE);
    expect(jsonText).not.toContain(WEBHOOK_UUID);
    expect(mdText).not.toContain(WEBHOOK_UUID);

    const doc = JSON.parse(jsonText);
    expect(doc.findings.some((f) => f.severity === 'HIGH' && f.category === 'Dependabot')).toBe(true);
    expect(doc.findings.some((f) => f.category === 'Branch protection')).toBe(true);
    expect(doc.findings.some((f) => f.category === 'Security suite')).toBe(true);
    expect(doc.findings.some((f) => f.title.includes('93d') || f.evidence.includes('93'))).toBe(true);
    const audit = doc.audits[0];
    expect(audit.actions_variable_names.names).toEqual(['PUBLIC_FLAG']);
    expect(audit.hooks.hooks[0].url).toContain('***REDACTED***');
    expect(audit.open_issues).toHaveLength(1);
    expect(mdText).toContain('AUD-001');
  });

  test('exit 0 with --fail-on high when no critical/high findings (mediums only)', async () => {
    const code = await run(['audit', '--out', outDir, '--fail-on', 'high'], {
      runner: makeRunner({ critical: false }), now: () => NOW, stdout: capture().write, stderr: capture().write,
    });
    expect(code).toBe(0);
  });

  test('--deep collects PR details/checks, branch dates and static findings', async () => {
    const code = await run(['audit', '--deep', '--out', outDir], {
      runner: makeRunner({ critical: true }), now: () => NOW, stdout: capture().write, stderr: capture().write,
    });
    expect(code).toBe(1);
    const doc = JSON.parse(fs.readFileSync(path.join(outDir, 'github-audit-2026-12-10.json'), 'utf8'));
    const audit = doc.audits[0];
    expect(audit.open_pr_details[0].checks.failing).toHaveLength(1);
    expect(audit.open_pr_details[0].checks.failing[0].name).toBe('unit-tests');
    const oldBranch = audit.branches_detail.find((b) => b.name === 'old-branch');
    expect(oldBranch.commit_date).toBe('2026-09-01T00:00:00Z');
    expect(audit.workflows_static[0].findings.map((f) => f.type)).toContain('pull_request_target');
    expect(doc.findings.some((f) => f.category === 'PR hygiene' && f.severity === 'MEDIUM')).toBe(true);
  });

  test('exit 3 when repository listing fails', async () => {
    const stderr = capture();
    const code = await run(['audit', '--out', outDir], {
      runner: makeRunner({ reposFail: true }), now: () => NOW, stdout: capture().write, stderr: stderr.write,
    });
    expect(code).toBe(3);
    expect(stderr.text()).toContain('Collection failed');
  });

  test('buildFindings assigns deterministic AUD ids sorted by severity', () => {
    const doc = {
      generated_at_utc: NOW.toISOString(),
      repos: [repoFixture(1)],
      audits: [{
        full_name: 'wfjajara/repo-1',
        protection: { status: 403, message: 'Upgrade to GitHub Pro' },
        rulesets: { status: 403, message: 'Upgrade to GitHub Pro' },
        dependabot_alerts: { status: 200, alerts: [{ severity: 'critical', ecosystem: 'npm', package: 'x' }] },
        secret_scanning_alerts: { status: 404, message: 'disabled' },
        code_scanning_alerts: { status: 403, message: 'disabled' },
        vulnerability_alerts: { status: 404 },
        sbom: { status: 404 },
        actions_permissions: { status: 200, enabled: true, allowed_actions: 'all', sha_pinning_required: false },
        actions_workflow_permissions: { status: 200, default_workflow_permissions: 'read' },
        hooks: { status: 200, hooks: [] },
        deploy_keys: { status: 200, keys: [] },
        license_probe: { status: 200, spdx_id: 'MIT' },
        community: { status: 200, health_percentage: 100, files: {} },
        open_pulls: [],
        open_issues: [],
        collaborators: [],
      }],
    };
    const findings = buildFindings(doc);
    expect(findings[0].id).toBe('AUD-001');
    expect(findings[0].severity).toBe('HIGH');
    expect(findings.map((f) => f.id)).toEqual(findings.map((_, i) => `AUD-${String(i + 1).padStart(3, '0')}`));
  });
});
