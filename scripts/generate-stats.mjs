#!/usr/bin/env node
/**
 * Gera assets/profile-stats.svg e atualiza o bloco <!-- STATS:START --> ... <!-- STATS:END -->
 * do README.md com dados reais da API do GitHub.
 *
 * Sem dependências: usa só o fetch nativo do Node 18+.
 * Uso:  GITHUB_TOKEN=xxx GH_USER=gomeslxy node scripts/generate-stats.mjs
 * (sem token também funciona, mas com limite de 60 req/h e sem o dado de contribuições do ano)
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";

const USER = process.env.GH_USER || "gomeslxy";
const TOKEN = process.env.GITHUB_TOKEN || "";
const ROOT = process.cwd();
const SVG_PATH = path.join(ROOT, "assets", "profile-stats.svg");
const README_PATH = path.join(ROOT, "README.md");

// Commits feitos por agentes/bots não contam como "autorais".
const EXCLUDED_AUTHORS = new Set(["claude", "github-actions[bot]", "dependabot[bot]", "vercel[bot]"]);

const API = "https://api.github.com";
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": `${USER}-profile-stats`,
  "X-GitHub-Api-Version": "2022-11-28",
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

async function gh(url, { allowEmpty = false } = {}) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const res = await fetch(url.startsWith("http") ? url : API + url, { headers });
    // 202 = GitHub ainda está calculando estatísticas; 204 = repositório vazio
    if (res.status === 204) return allowEmpty ? [] : null;
    if (res.status === 202) { await new Promise((r) => setTimeout(r, 2000)); continue; }
    if (res.status === 409 && allowEmpty) return []; // repositório vazio
    if (!res.ok) throw new Error(`${res.status} ${res.statusText} em ${url}`);
    return { data: await res.json(), link: res.headers.get("link") };
  }
  return allowEmpty ? [] : null;
}

async function paginate(url) {
  const out = [];
  let next = url;
  while (next) {
    const r = await gh(next, { allowEmpty: true });
    if (!r || Array.isArray(r)) break;
    out.push(...r.data);
    const m = r.link && r.link.match(/<([^>]+)>;\s*rel="next"/);
    next = m ? m[1] : null;
  }
  return out;
}

async function graphql(query, variables) {
  if (!TOKEN) return null;
  const res = await fetch(`${API}/graphql`, {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) return null;
  const json = await res.json();
  return json.errors ? null : json.data;
}

async function collect() {
  const { data: user } = await gh(`/users/${USER}`);
  const repos = await paginate(`/users/${USER}/repos?type=owner&per_page=100`);
  const own = repos.filter((r) => !r.fork && !r.archived);

  let commits = 0;
  const languages = {};
  let lastPush = null;

  for (const repo of own) {
    const contributors = await paginate(`/repos/${repo.full_name}/contributors?anon=1&per_page=100`);
    for (const c of contributors) {
      const id = String(c.login || c.name || "").toLowerCase();
      if (c.type === "Bot" || id.endsWith("[bot]") || EXCLUDED_AUTHORS.has(id)) continue;
      commits += c.contributions || 0;
    }
    const langs = await gh(`/repos/${repo.full_name}/languages`, { allowEmpty: true });
    if (langs && !Array.isArray(langs)) {
      for (const [lang, bytes] of Object.entries(langs.data)) languages[lang] = (languages[lang] || 0) + bytes;
    }
    if (repo.name !== USER && (!lastPush || repo.pushed_at > lastPush.at)) {
      lastPush = { at: repo.pushed_at, name: repo.name };
    }
  }

  // PRs mergeados em repositórios de outras pessoas (open source)
  const search = await gh(
    `/search/issues?q=${encodeURIComponent(`is:pr is:merged author:${USER} -user:${USER}`)}&per_page=20`
  );
  const mergedPRs = search.data.items.map((i) => ({
    repo: i.repository_url.replace(`${API}/repos/`, ""),
    number: i.number,
  }));
  const mergedTotal = search.data.total_count;

  // Contribuições no último ano (mesmo número do gráfico verde do perfil)
  const gql = await graphql(
    `query($login:String!){ user(login:$login){ contributionsCollection { contributionCalendar { totalContributions } } } }`,
    { login: USER }
  );
  const yearContrib = gql?.user?.contributionsCollection?.contributionCalendar?.totalContributions ?? null;

  const totalBytes = Object.values(languages).reduce((a, b) => a + b, 0) || 1;
  const topLangs = Object.entries(languages)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, bytes]) => ({ name, pct: (bytes / totalBytes) * 100 }));

  return {
    commits,
    publicRepos: user.public_repos,
    ownRepos: own.length,
    yearContrib,
    mergedTotal,
    mergedPRs,
    topLangs,
    lastPush,
  };
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const fmt = (n) => (n == null ? "—" : Number(n).toLocaleString("pt-BR"));

function renderSvg(s, updatedLabel) {
  const W = 1200, H = 336;
  const card = (x, value, label, highlight = false) => `
    <g transform="translate(${x} 0)">
      <rect x="0.5" y="0.5" width="283" height="119" rx="12" fill="#0d1117" stroke="${highlight ? "#3fb950" : "#30363d"}" stroke-opacity="${highlight ? 0.7 : 1}"/>
      <rect x="24" y="22" width="28" height="3" rx="1.5" fill="#3fb950"/>
      <text x="24" y="74" class="sans num">${esc(value)}</text>
      <text x="24" y="100" class="sans lbl">${esc(label)}</text>
    </g>`;

  const shades = ["#3fb950", "#7ee787", "#238636", "#aff5b4", "#116329"];
  const barX = 28, barW = 734;
  let acc = 0;
  const bar = s.topLangs.map((l, i) => {
    const w = (l.pct / 100) * barW;
    const seg = `<rect x="${(barX + acc).toFixed(1)}" y="70" width="${Math.max(w, 2).toFixed(1)}" height="10" fill="${shades[i]}"/>`;
    acc += w;
    return seg;
  }).join("");
  let lx = barX;
  const legend = s.topLangs.map((l, i) => {
    const x = lx;
    lx += 16 + (l.name.length + l.pct.toFixed(1).length + 2) * 8.2 + 28;
    return `<circle cx="${x + 5}" cy="111" r="5" fill="${shades[i]}"/>
      <text x="${x + 16}" y="116" class="sans leg">${esc(l.name)} <tspan class="dim">${l.pct.toFixed(1)}%</tspan></text>`;
  }).join("");

  const pr = s.mergedPRs[0];
  const prLine = pr ? `${pr.repo.split("/")[1]} #${pr.number}` : "—";
  const prOwner = pr ? pr.repo.split("/")[0] : "";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Estatísticas do GitHub de ${esc(USER)}">
  <defs>
    <style>
      .sans { font-family: 'Segoe UI', -apple-system, Helvetica, Arial, sans-serif; }
      .mono { font-family: ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', monospace; }
      .num { font-size: 42px; font-weight: 700; fill: #e6edf3; letter-spacing: -1px; }
      .lbl { font-size: 15px; fill: #7d8590; }
      .ttl { font-size: 13px; font-weight: 600; fill: #7d8590; letter-spacing: 1.5px; }
      .leg { font-size: 14px; fill: #c9d1d9; }
      .dim { fill: #7d8590; }
    </style>
    <clipPath id="barclip"><rect x="${barX}" y="70" width="${barW}" height="10" rx="5"/></clipPath>
  </defs>

  ${card(0, fmt(s.commits), "commits autorais", false)}
  ${card(305, fmt(s.publicRepos), "repositórios públicos")}
  ${s.yearContrib != null
    ? card(610, fmt(s.yearContrib), "contribuições no último ano")
    : card(610, `${(s.topLangs[0]?.pct ?? 0).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`, `do código em ${s.topLangs[0]?.name ?? "—"}`)}
  ${card(915, fmt(s.mergedTotal), "PR open source mergeado", true)}

  <g transform="translate(0 140)">
    <rect x="0.5" y="0.5" width="789" height="159" rx="12" fill="#0d1117" stroke="#30363d"/>
    <text x="28" y="40" class="sans ttl">LINGUAGENS · REPOSITÓRIOS PRÓPRIOS</text>
    <rect x="${barX}" y="70" width="${barW}" height="10" rx="5" fill="#21262d"/>
    <g clip-path="url(#barclip)">${bar}</g>
    ${legend}
  </g>

  <g transform="translate(810 140)">
    <rect x="0.5" y="0.5" width="389" height="159" rx="12" fill="#0d1117" stroke="#30363d"/>
    <text x="28" y="40" class="sans ttl">OPEN SOURCE</text>
    <text x="28" y="80" class="sans" font-size="22" font-weight="600" fill="#e6edf3">${esc(prLine)}</text>
    <text x="28" y="106" class="sans lbl">${esc(prOwner)}</text>
    <rect x="28" y="120" width="86" height="24" rx="12" fill="#3fb950" fill-opacity="0.15" stroke="#3fb950" stroke-opacity="0.5"/>
    <text x="71" y="137" text-anchor="middle" class="sans" font-size="13" font-weight="600" fill="#3fb950">merged</text>
  </g>

  <text x="0" y="${H - 12}" class="mono" font-size="12" fill="#484f58">último push: ${esc(s.lastPush?.name || "—")}</text>
  <text x="${W}" y="${H - 12}" text-anchor="end" class="mono" font-size="12" fill="#484f58">gerado via GitHub Actions · atualizado em ${esc(updatedLabel)}</text>
</svg>
`;
}

function renderReadmeBlock(s, updatedLabel) {
  return [
    "<!-- STATS:START -->",
    '<p align="center">',
    '  <img src="./assets/profile-stats.svg" alt="Estatísticas do GitHub" width="100%" />',
    "</p>",
    `<p align="center"><sub>${fmt(s.commits)} commits autorais em ${fmt(s.publicRepos)} repositórios públicos · ${fmt(s.mergedTotal)} PR open source mergeado · atualizado em ${updatedLabel}</sub></p>`,
    "<!-- STATS:END -->",
  ].join("\n");
}

async function main() {
  const stats = await collect();

  // Hash só dos dados: se nada mudou, não reescreve nada (evita commits vazios).
  const hash = createHash("sha1").update(JSON.stringify({ ...stats, lastPush: stats.lastPush?.name })).digest("hex").slice(0, 12);
  const previous = await readFile(SVG_PATH, "utf8").catch(() => "");
  if (previous.includes(`data-hash:${hash}`)) {
    console.log("Estatísticas sem mudanças, nada a fazer.");
    return;
  }

  const updatedLabel = new Date().toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
  const svg = renderSvg(stats, updatedLabel).replace("<defs>", `<!-- data-hash:${hash} -->\n  <defs>`);
  await mkdir(path.dirname(SVG_PATH), { recursive: true });
  await writeFile(SVG_PATH, svg);

  const readme = await readFile(README_PATH, "utf8").catch(() => null);
  if (readme && readme.includes("<!-- STATS:START -->") && readme.includes("<!-- STATS:END -->")) {
    const updated = readme.replace(/<!-- STATS:START -->[\s\S]*?<!-- STATS:END -->/, renderReadmeBlock(stats, updatedLabel));
    await writeFile(README_PATH, updated);
  }

  console.log("Estatísticas atualizadas:", JSON.stringify(stats, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
