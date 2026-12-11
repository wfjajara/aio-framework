'use strict';

/**
 * Inventory report rendering (GHCLI-001a slice).
 * Deterministic: repos sorted by updated_at desc (then full_name), fixed
 * section order, no locale-dependent formatting.
 */

const fs = require('fs');
const path = require('path');

function dateOnly(iso) {
  return iso && String(iso).slice(0, 10) ? String(iso).slice(0, 10) : '—';
}

function escCell(value) {
  if (value === null || value === undefined || value === '') return '—';
  return String(value).replace(/\|/g, '\\|').replace(/\s+/g, ' ').trim().slice(0, 160);
}

function visibilityLabel(repo) {
  let label = repo.private ? 'privado' : 'público';
  if (repo.fork) label += ' (fork)';
  if (repo.archived) label += ' (archived)';
  return label;
}

function sortedRepos(repos) {
  return [...(repos || [])].sort((a, b) => {
    const byUpdated = String(b.updated_at || '').localeCompare(String(a.updated_at || ''));
    if (byUpdated !== 0) return byUpdated;
    return String(a.full_name || '').localeCompare(String(b.full_name || ''));
  });
}

function languageCounts(repos) {
  const counts = {};
  for (const repo of repos) {
    const lang = repo.language || 'null';
    counts[lang] = (counts[lang] || 0) + 1;
  }
  return counts;
}

function renderInventoryMarkdown(document) {
  const repos = sortedRepos(document.repos);
  const user = document.user || {};
  const orgs = Array.isArray(document.orgs) ? document.orgs : [];
  const date = String(document.generated_at_utc || '').slice(0, 10);
  const lines = [];

  lines.push(`# GitHub Inventory — ${date}`);
  lines.push('');
  lines.push(`- Gerado (UTC): \`${document.generated_at_utc}\` via \`gh api\` (somente leitura)`);
  lines.push(`- Conta: **${escCell(user.login)}** (${escCell(user.name)}) — tipo \`${escCell(user.type)}\`, URL: ${escCell(user.html_url)}`);
  lines.push(`- Orgs: **${orgs.length}**; Memberships: **${Array.isArray(document.memberships) ? document.memberships.length : 0}**`);
  lines.push(`- Rate limit core (fim): ${JSON.stringify(document.rate_limit_core || null)}`);
  lines.push(`- Repositórios acessíveis: **${repos.length}**`);
  if (Array.isArray(document.errors) && document.errors.length > 0) {
    lines.push(`- Erros de coleta (não-fatais): ${document.errors.length} — ver seção Erros no JSON`);
  }
  lines.push('');
  lines.push('## Totais');
  lines.push('');
  lines.push(`- Privados: ${repos.filter((r) => r.private).length} | Públicos: ${repos.filter((r) => !r.private).length} | Forks: ${repos.filter((r) => r.fork).length} | Arquivados: ${repos.filter((r) => r.archived).length}`);
  lines.push(`- Linguagens (primária): ${JSON.stringify(languageCounts(repos))}`);
  lines.push(`- Issues abertas (API, inclui PRs; campo open_issues_count): **${repos.reduce((sum, r) => sum + (r.open_issues_count || 0), 0)}**`);
  lines.push('');
  lines.push('## Tabela — todos os repositórios');
  lines.push('');
  lines.push('| Repo | Vis. | Linguagem | Branch padrão | Criado | Último push | ★/⑂ | Issues (API) | Tamanho KB |');
  lines.push('|---|---|---|---|---|---|---|---|---|');
  for (const repo of repos) {
    lines.push(
      `| [${escCell(repo.full_name)}](${repo.html_url || ''}) | ${visibilityLabel(repo)} | ${escCell(repo.language)} | \`${escCell(repo.default_branch)}\` | ${dateOnly(repo.created_at)} | ${dateOnly(repo.pushed_at)} | ${repo.stargazers_count || 0}/${repo.forks_count || 0} | ${repo.open_issues_count || 0} | ${repo.size === null || repo.size === undefined ? '—' : repo.size} |`,
    );
  }
  lines.push('');
  lines.push('## Observações (derivadas dos dados)');
  lines.push('');
  let noted = false;
  for (const repo of repos) {
    if (!repo.language) {
      lines.push(`- \`${escCell(repo.full_name)}\`: linguagem primária \`null\` na API.`);
      noted = true;
    }
    if (repo.default_branch && repo.default_branch !== 'main') {
      lines.push(`- \`${escCell(repo.full_name)}\`: branch padrão é \`${escCell(repo.default_branch)}\` (diferente de \`main\`).`);
      noted = true;
    }
  }
  if (orgs.length === 0) {
    lines.push('- Nenhuma organização/membership retornada para esta conta nas consultas `/user/orgs` e `/user/memberships/orgs`.');
    noted = true;
  }
  if (!noted) lines.push('- Nenhuma observação automática.');
  lines.push('');
  lines.push('---');
  lines.push('Gerado localmente via `gh api` autenticado; nenhum dado foi alterado no GitHub (somente leitura).');
  lines.push('');
  return `${lines.join('\n')}`;
}

function renderInventoryJson(document) {
  return `${JSON.stringify(document, null, 2)}\n`;
}

function writeInventory({ document, format = 'both', outDir }) {
  const date = String(document.generated_at_utc || '').slice(0, 10);
  const base = `github-inventory-${date}`;
  fs.mkdirSync(outDir, { recursive: true });
  const paths = [];
  if (format === 'md' || format === 'both') {
    const mdPath = path.join(outDir, `${base}.md`);
    fs.writeFileSync(mdPath, renderInventoryMarkdown(document), 'utf8');
    paths.push(mdPath);
  }
  if (format === 'json' || format === 'both') {
    const jsonPath = path.join(outDir, `${base}.json`);
    fs.writeFileSync(jsonPath, renderInventoryJson(document), 'utf8');
    paths.push(jsonPath);
  }
  return paths;
}

module.exports = {
  renderInventoryMarkdown,
  renderInventoryJson,
  writeInventory,
  sortedRepos,
};
