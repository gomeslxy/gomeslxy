<div align="center">

<img src="./assets/header.svg" alt="Lucas Gomes — Desenvolvedor Full-Stack" width="100%" />

<br/>

[![Portfólio](https://img.shields.io/badge/Portfólio-lucasgomes--dev.vercel.app-0d1117?style=for-the-badge&logo=vercel&logoColor=3fb950)](https://lucasgomes-dev.vercel.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Lucas_Gomes-0d1117?style=for-the-badge&logo=linkedin&logoColor=3fb950)](https://www.linkedin.com/in/lucas-gomes-amaral-8b058b391/)
[![E-mail](https://img.shields.io/badge/E--mail-la181009@gmail.com-0d1117?style=for-the-badge&logo=gmail&logoColor=3fb950)](mailto:la181009@gmail.com)

</div>

<br/>

Desenvolvo do **front-end ao banco de dados**, com foco em tempo real, segurança e integrações com IA. Aprendo construindo: cada repositório aqui nasceu de um problema real.

<table>
  <tr>
    <td width="33%" valign="top">🎓 <b>Formação</b><br/><sub>2º ano do ensino médio · conclusão em 2027</sub></td>
    <td width="33%" valign="top">📜 <b>Certificados</b><br/><sub>SENAI: JavaScript (60h) e Marketing Digital com IA (30h) · Excel Profissional (28h)</sub></td>
    <td width="33%" valign="top">🌎 <b>Idiomas</b><br/><sub>Português nativo · Inglês fluente (Callan Stage 10 · B2)</sub></td>
  </tr>
</table>

<br/>

## Em números

<!-- STATS:START -->
<p align="center">
  <img src="./assets/profile-stats.svg" alt="Estatísticas do GitHub" width="100%" />
</p>
<p align="center"><sub>381 commits autorais em 9 repositórios públicos · 4 PR open source mergeado · atualizado em 16/12/2026</sub></p>
<!-- STATS:END -->

<br/>

## Stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=ts,js,rust,nextjs,react,tailwind,threejs,vite&theme=dark" alt="Linguagens e frontend" />
  <br/>
  <img src="https://skillicons.dev/icons?i=nodejs,supabase,postgres,redis,vitest,githubactions,vercel,obsidian&theme=dark" alt="Backend e ferramentas" />
</p>

| | |
| :--- | :--- |
| **Dados** | PostgreSQL com RLS · pgvector (HNSW) · pg_cron · Supabase Realtime e Auth · Upstash Redis e QStash |
| **IA** | Groq · Gemini · Cerebras · SambaNova · Whisper · RAG com fallback entre provedores |
| **Integrações** | WhatsApp Cloud API · Meta Webhooks · Google Calendar e Gmail · Stripe · PIX · Resend · Telegram |
| **Motion** | Framer Motion · GSAP · Lenis · React Three Fiber |

<br/>

## Projetos em destaque

<table>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/gomeslxy/Agendra">Agendra</a></h3>
      <img src="https://img.shields.io/badge/projeto_de_estudo-em_desenvolvimento-3fb950?style=flat-square" alt="status" />
      <img src="https://img.shields.io/github/last-commit/gomeslxy/Agendra?style=flat-square&color=30363d&label=último%20commit" alt="último commit" />
      <p>SaaS multi-tenant em que a IA responde, qualifica e agenda leads pelo WhatsApp e pelo Instagram.</p>
      <ul>
        <li>Isolamento por empresa com <b>RLS</b> no PostgreSQL</li>
        <li>IA com <b>4 provedores</b> e circuit breaker</li>
        <li>Locks no Redis contra agendamento duplo</li>
        <li><b>332 commits</b> · 83 migrations · 44 arquivos de teste · CI</li>
      </ul>
      <sub><code>Next.js 16</code> <code>Supabase</code> <code>pgvector</code> <code>Redis</code> <code>Stripe</code></sub>
      <br/><br/>
      <a href="https://www.agendra.site">agendra.site ↗</a>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/gomeslxy/bonds-agence">Bonds Agence</a></h3>
      <img src="https://img.shields.io/badge/status-finalizado-3fb950?style=flat-square" alt="status" />
      <p>E-commerce full-stack de streetwear, com loja, checkout e painel administrativo.</p>
      <ul>
        <li>Checkout e webhooks com <b>Stripe</b>, cupons e CEP</li>
        <li>Estoque em <b>tempo real</b> com baixa atômica em SQL</li>
        <li>Rate limiting com Redis e Auth PKCE com SSR</li>
        <li>E-mails transacionais com Resend</li>
      </ul>
      <sub><code>Next.js 16</code> <code>Supabase</code> <code>Stripe</code> <code>Upstash</code> <code>Zustand</code></sub>
      <br/><br/>
      <a href="https://bonds-agence.vercel.app">bonds-agence.vercel.app ↗</a>
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <h3>Open source · <a href="https://github.com/Ayoub-Yone/Lucent-Obsidian/pull/42">Lucent Obsidian #42</a></h3>
      <img src="https://img.shields.io/badge/PR-merged-3fb950?style=flat-square&logo=github" alt="merged" />
      <img src="https://img.shields.io/badge/Rust-wgpu_·_Win32_·_DX12-30363d?style=flat-square&logo=rust" alt="rust" />
      <p>O Lucent Obsidian é uma barra de tarefas em Rust que substitui a do Windows. No Windows 10 com GPU AMD e dois monitores, ele fechava sem abrir janela e travava o DWM. Rastreei a causa até um <code>dxcompiler.dll</code> incompatível carregado pelo <code>PATH</code>, forcei o compilador FXC nativo, unifiquei a <code>wgpu::Instance</code> entre os monitores e corrigi os caminhos de log. <b>8 arquivos em 3 crates · +179 / −35 linhas.</b></p>
    </td>
  </tr>
</table>

<br/>

## Outros projetos

| Projeto | Em uma linha | Status |
| :--- | :--- | :---: |
| [**lucasgomes.dev**](https://github.com/gomeslxy/lucasgomes.dev) | Portfólio atual com estudos de caso · Next.js 15 e Motion | [no ar ↗](https://lucasgomes-dev.vercel.app) |
| [**carol-convite**](https://github.com/gomeslxy/carol-convite) | Convite interativo de 18 anos com RSVP pelo WhatsApp | [no ar ↗](https://www.convitecarol.site) |
| **valentines-carol** <sub>(repo privado)</sub> | Presente digital com player e letra sincronizada · GSAP | [no ar ↗](https://valentines-carol.vercel.app) |
| [**portfolio-gomes**](https://github.com/gomeslxy/portfolio-gomes) | Portfólio 3D em WebGL · React Three Fiber | [no ar ↗](https://portfolio-gomes.vercel.app) |
| [**gomes-bot-v2**](https://github.com/gomeslxy/gomes-bot-v2) | Assistente no Telegram com IA, Gmail, Agenda, Spotify e controle do PC | local · ainda não publicado |
| **obsidian-brain** <sub>(repo privado)</sub> | Segundo cérebro (PARA) que serve de contexto para agentes de IA | em uso |
| [**portfolio-lucas**](https://github.com/gomeslxy/portfolio-lucas) | Meu primeiro portfólio, guardado como registro da evolução | arquivado |

<br/>

## Agora

- **Agendra:** estabilidade da IA, latência e cobertura de testes.
- **Rust e sistemas no Windows:** wgpu, Win32 e DWM.
- **Primeira oportunidade:** procurando entrar em um time de desenvolvimento (presencial, híbrido ou remoto).

<details>
<summary><b>Trajetória em 2026</b></summary>
<br/>

| Quando | Marco |
| :--- | :--- |
| Abr | Primeiro portfólio em React · primeiras versões da Bonds Agence |
| Mai | Bonds Agence publicada · início do Agendra · Excel Profissional |
| Jun | JavaScript no SENAI · IA multi-provedor, WhatsApp e Instagram no Agendra |
| Jul–Ago | Inglês Callan Stage 10 (B2) · Marketing Digital com IA no SENAI |
| Nov | lucasgomes.dev · convite interativo · reestruturação do Agendra |
| Dez | Primeiro PR open source mergeado, em Rust |

</details>

<br/>

<div align="center">
  <img src="https://img.shields.io/github/followers/gomeslxy?style=flat-square&color=0d1117&labelColor=0d1117&label=seguidores&logo=github" alt="seguidores" />
  <br/>
  <sub>Indaiatuba, SP · estatísticas atualizadas automaticamente via GitHub Actions</sub>
</div>
