'use strict';

/**
 * GitHub inventory collector (GHCLI-001a).
 *
 * Read-only by construction: every call goes through the injected runner as
 * `gh api <path>` GETs or `gh --version` / `gh auth status` preflight checks.
 * No secret or variable values are ever requested in this slice.
 */

const { execFile } = require('child_process');

const PER_PAGE = 100;
const MAX_PAGES = 200;

class GhUnavailableError extends Error {
  constructor(message, cause) {
    super(message);
    this.name = 'GhUnavailableError';
    this.code = 'GH_UNAVAILABLE';
    this.cause = cause;
  }
}

class GhUnauthenticatedError extends Error {
  constructor(message) {
    super(message);
    this.name = 'GhUnauthenticatedError';
    this.code = 'GH_UNAUTHENTICATED';
  }
}

class CollectorError extends Error {
  constructor(endpoint, status, detail) {
    super(`gh api ${endpoint} failed${status ? ` (HTTP ${status})` : ''}: ${detail}`);
    this.name = 'CollectorError';
    this.code = 'COLLECTOR_ERROR';
    this.endpoint = endpoint;
    this.status = status;
  }
}

function defaultRunner(args) {
  return new Promise((resolve, reject) => {
    execFile('gh', args, { maxBuffer: 64 * 1024 * 1024, windowsHide: true }, (err, stdout, stderr) => {
      if (err && err.code === 'ENOENT') {
        const spawnErr = new Error('spawn gh ENOENT');
        spawnErr.code = 'ENOENT';
        reject(spawnErr);
        return;
      }
      const status = err ? (typeof err.code === 'number' ? err.code : 1) : 0;
      resolve({ status, stdout: stdout || '', stderr: stderr || '' });
    });
  });
}

function httpStatusFrom(text) {
  const match = /HTTP (\d{3})/.exec(text || '');
  return match ? Number(match[1]) : null;
}

function slimUser(user) {
  if (!user || typeof user !== 'object') return null;
  return {
    login: user.login || null,
    name: user.name || null,
    type: user.type || null,
    html_url: user.html_url || null,
    public_repos: typeof user.public_repos === 'number' ? user.public_repos : null,
    created_at: user.created_at || null,
  };
}

function slimOrg(org) {
  if (!org || typeof org !== 'object') return null;
  return {
    login: org.login || null,
    name: org.name || null,
    html_url: org.html_url || null,
    description: org.description || null,
  };
}

function slimMembership(membership) {
  if (!membership || typeof membership !== 'object') return null;
  const org = membership.organization || {};
  return {
    organization: { login: org.login || null, html_url: org.html_url || null },
    role: membership.role || null,
    state: membership.state || null,
  };
}

function slimRepo(repo) {
  if (!repo || typeof repo !== 'object') return null;
  const owner = repo.owner || {};
  return {
    id: repo.id || null,
    name: repo.name || null,
    full_name: repo.full_name || null,
    html_url: repo.html_url || null,
    description: repo.description || null,
    homepage: repo.homepage || null,
    private: Boolean(repo.private),
    fork: Boolean(repo.fork),
    archived: Boolean(repo.archived),
    disabled: Boolean(repo.disabled),
    language: repo.language || null,
    default_branch: repo.default_branch || null,
    topics: Array.isArray(repo.topics) ? repo.topics : [],
    license: repo.license ? { spdx_id: repo.license.spdx_id || null, name: repo.license.name || null } : null,
    owner: { login: owner.login || null, type: owner.type || null, html_url: owner.html_url || null },
    permissions: repo.permissions || null,
    created_at: repo.created_at || null,
    updated_at: repo.updated_at || null,
    pushed_at: repo.pushed_at || null,
    size: typeof repo.size === 'number' ? repo.size : null,
    stargazers_count: repo.stargazers_count || 0,
    forks_count: repo.forks_count || 0,
    watchers_count: repo.watchers_count || 0,
    open_issues_count: repo.open_issues_count || 0,
    has_issues: Boolean(repo.has_issues),
    has_wiki: Boolean(repo.has_wiki),
    has_projects: Boolean(repo.has_projects),
    has_discussions: Boolean(repo.has_discussions),
    has_pages: Boolean(repo.has_pages),
  };
}

function createCollector(runner = defaultRunner) {
  async function run(args) {
    try {
      return await runner(args);
    } catch (err) {
      if (err && err.code === 'ENOENT') {
        throw new GhUnavailableError(
          'GitHub CLI (`gh`) was not found in PATH. Install it and run `gh auth login`, then retry.',
          err,
        );
      }
      throw err;
    }
  }

  async function preflight() {
    const version = await run(['--version']);
    if (version.status !== 0) {
      throw new GhUnavailableError(
        `GitHub CLI (gh) is not usable: ${String(version.stderr || version.stdout || 'unknown error').trim()}`,
      );
    }
    const auth = await run(['auth', 'status']);
    if (auth.status !== 0) {
      throw new GhUnauthenticatedError(
        'GitHub CLI is not authenticated. Run `gh auth login` (scopes: repo, read:org) and retry.',
      );
    }
  }

  async function apiJson(endpoint) {
    const res = await run(['api', endpoint]);
    if (res.status !== 0) {
      throw new CollectorError(endpoint, httpStatusFrom(res.stderr) || httpStatusFrom(res.stdout), String(res.stderr || res.stdout || '').trim().slice(0, 300));
    }
    try {
      return res.stdout.trim() ? JSON.parse(res.stdout) : {};
    } catch (parseErr) {
      throw new CollectorError(endpoint, res.status, `invalid JSON response: ${parseErr.message}`);
    }
  }

  async function bestEffort(endpoint, slimFn) {
    try {
      const data = await apiJson(endpoint);
      return { value: slimFn(data), error: null };
    } catch (err) {
      return {
        value: endpoint.endsWith('orgs') || endpoint.endsWith('memberships/orgs') ? [] : null,
        error: { endpoint, status: err.status || null, message: err.message },
      };
    }
  }

  async function listRepos({ org, limit }) {
    const base = org
      ? `orgs/${encodeURIComponent(org)}/repos?per_page=${PER_PAGE}&sort=updated&direction=desc`
      : `user/repos?affiliation=owner,collaborator,organization_member&visibility=all&sort=updated&direction=desc&per_page=${PER_PAGE}`;
    const repos = [];
    for (let page = 1; page <= MAX_PAGES; page += 1) {
      const items = await apiJson(`${base}&page=${page}`);
      if (!Array.isArray(items)) {
        throw new CollectorError(`${base}&page=${page}`, 200, 'expected a JSON array of repositories');
      }
      repos.push(...items);
      if (limit && repos.length >= limit) return repos.slice(0, limit).map(slimRepo);
      if (items.length < PER_PAGE) break;
    }
    return repos.map(slimRepo);
  }

  async function collectInventory({ org = null, limit = null } = {}) {
    await preflight();
    const errors = [];
    const user = slimUser(await apiJson('user'));

    const orgsResult = await bestEffort('user/orgs', (data) => (Array.isArray(data) ? data : []).map(slimOrg).filter(Boolean));
    if (orgsResult.error) errors.push(orgsResult.error);
    const membershipsResult = await bestEffort('user/memberships/orgs', (data) => (Array.isArray(data) ? data : []).map(slimMembership).filter(Boolean));
    if (membershipsResult.error) errors.push(membershipsResult.error);

    const repos = await listRepos({ org, limit });

    const rateResult = await bestEffort('rate_limit', (data) => (data && data.resources && data.resources.core) || null);
    if (rateResult.error) errors.push(rateResult.error);

    return {
      user,
      orgs: orgsResult.value || [],
      memberships: membershipsResult.value || [],
      repos,
      rate_limit_core: rateResult.value || null,
      errors,
    };
  }

  return { preflight, apiJson, listRepos, collectInventory };
}

module.exports = {
  createCollector,
  defaultRunner,
  slimRepo,
  slimUser,
  slimOrg,
  slimMembership,
  CollectorError,
  GhUnavailableError,
  GhUnauthenticatedError,
};
