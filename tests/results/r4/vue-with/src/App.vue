<script setup>
const go = () => alert('login');
</script>

<template>
  <div class="page">
    <header class="nav">
      <div class="container nav-inner">
        <a class="logo" href="#top" aria-label="FlowAI home">
          <svg class="logo-mark" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d="M3 8h10a4 4 0 0 1 0 8H8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            <circle cx="19" cy="8" r="2" fill="currentColor" />
            <circle cx="5" cy="16" r="2" fill="currentColor" />
          </svg>
          FlowAI
        </a>
        <button class="btn btn-ghost" type="button" @click="go">Login</button>
      </div>
    </header>

    <main id="top">
      <section class="hero">
        <div class="container hero-grid">
          <div class="hero-copy">
            <p class="eyebrow">Introducing FlowAI 2.0</p>
            <h1>Get more done with AI built into your workflow</h1>
            <p class="lead">Productivity that stays out of your way, built for teams worldwide.</p>
            <div class="actions">
              <button class="btn btn-primary" type="button">Get started now</button>
              <button class="btn btn-secondary" type="button">Watch demo</button>
              <button class="btn btn-link" type="button">Pricing</button>
            </div>
          </div>

          <svg class="hero-art" viewBox="0 0 480 360" role="img" aria-label="Diagram of work moving through connected steps">
            <g fill="none" stroke="var(--border-strong)" stroke-width="1.5">
              <path d="M96 90h110a34 34 0 0 1 34 34v32a34 34 0 0 0 34 34h80" />
              <path d="M96 270h90a34 34 0 0 0 34-34" />
            </g>
            <g fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.5">
              <rect x="40" y="62" width="112" height="56" rx="12" />
              <rect x="40" y="242" width="112" height="56" rx="12" />
              <rect x="328" y="162" width="112" height="56" rx="12" />
            </g>
            <rect x="328" y="162" width="112" height="56" rx="12" fill="var(--accent)" />
            <g fill="var(--text-3)">
              <rect x="58" y="84" width="48" height="6" rx="3" />
              <rect x="58" y="98" width="72" height="6" rx="3" />
              <rect x="58" y="264" width="56" height="6" rx="3" />
              <rect x="58" y="278" width="40" height="6" rx="3" />
            </g>
            <g fill="var(--accent-ink)">
              <rect x="346" y="184" width="52" height="6" rx="3" />
              <rect x="346" y="198" width="76" height="6" rx="3" />
            </g>
          </svg>
        </div>
      </section>

      <section class="features" aria-label="Features">
        <div class="container feature-grid">
          <article class="card">
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3 5 13h6l-1 8 8-10h-6l1-8z" /></svg>
            <h2>Fast</h2>
            <p>Tasks finish in seconds, so your team spends its time on the work that needs people.</p>
          </article>
          <article class="card">
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
            <h2>Secure</h2>
            <p>Your data stays yours, protected in transit and at rest.</p>
          </article>
          <article class="card">
            <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18 10 12l4 4 6-8" /><path d="M15 8h5v5" /></svg>
            <h2>Growth</h2>
            <p>Automation that scales with your team, from the first project to the hundredth.</p>
          </article>
        </div>
      </section>
    </main>
  </div>
</template>

<style>
:root {
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-6: 24px; --space-8: 32px; --space-12: 48px; --space-16: 64px; --space-24: 96px;
  --radius-sm: 4px; --radius-md: 8px; --radius-lg: 12px; --radius-xl: 16px;

  --bg: #f7f6f3;
  --surface: #ffffff;
  --text: #1c1d1f;
  --text-2: #55585c;
  --text-3: #6b6e72;
  --accent: #1f4fd8;
  --accent-hover: #1a43b8;
  --accent-ink: #ffffff;
  --border: color-mix(in srgb, var(--text) 10%, transparent);
  --border-strong: color-mix(in srgb, var(--text) 22%, transparent);
  --shadow-raised: 0 1px 2px rgba(28, 29, 31, 0.06), 0 2px 8px rgba(28, 29, 31, 0.04);

  --font-ui: Inter, "Segoe UI", system-ui, -apple-system, sans-serif;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-fast: 150ms; --dur-enter: 400ms;
  --gutter: 16px;
}

@media (min-width: 768px) { :root { --gutter: 24px; } }
@media (min-width: 1024px) { :root { --gutter: 32px; } }

*, *::before, *::after { box-sizing: border-box; }

body {
  margin: 0;
  font-family: var(--font-ui);
  font-size: 16px;
  line-height: 1.6;
  font-weight: 400;
  background: var(--bg);
  color: var(--text);
  -webkit-font-smoothing: antialiased;
}

h1, h2, p { margin: 0; }

.container { width: 100%; max-width: 1180px; margin: 0 auto; padding: 0 var(--gutter); }

.nav { border-bottom: 1px solid var(--border); }
.nav-inner { display: flex; align-items: center; justify-content: space-between; height: 64px; }
.logo { display: inline-flex; align-items: center; gap: var(--space-2); font-size: 18px; font-weight: 500; color: var(--text); text-decoration: none; border-radius: var(--radius-sm); }
.logo-mark { color: var(--accent); }

.hero { padding: var(--space-16) 0; }
.hero-grid { display: grid; gap: var(--space-12); align-items: center; }
.hero-copy { display: grid; gap: var(--space-6); justify-items: start; max-width: 600px; animation: enter var(--dur-enter) var(--ease) both; }
.eyebrow { font-size: 14px; font-weight: 500; color: var(--accent); }
h1 { font-size: clamp(32px, 5vw, 56px); line-height: 1.1; font-weight: 500; letter-spacing: -0.02em; text-wrap: balance; }
.lead { font-size: 18px; color: var(--text-2); max-width: 52ch; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3); margin-top: var(--space-2); }
.hero-art { width: 100%; height: auto; max-width: 480px; justify-self: center; }

@media (min-width: 1024px) {
  .hero { padding: var(--space-24) 0; }
  .hero-grid { grid-template-columns: 1.15fr 1fr; gap: var(--space-16); }
}

.btn {
  font: inherit; font-size: 14px; font-weight: 500; line-height: 1;
  display: inline-flex; align-items: center; justify-content: center;
  height: 44px; padding: 0 var(--space-6);
  border: 1px solid transparent; border-radius: var(--radius-md);
  cursor: pointer;
  transition: background-color var(--dur-fast) var(--ease), border-color var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease), transform var(--dur-fast) var(--ease);
}
.btn:focus-visible, .logo:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.btn:active { transform: translateY(1px); }
.btn:disabled { opacity: 0.5; cursor: not-allowed; }
.btn-primary { background: var(--accent); color: var(--accent-ink); }
.btn-primary:hover { background: var(--accent-hover); }
.btn-secondary { background: var(--surface); color: var(--text); border-color: var(--border-strong); }
.btn-secondary:hover { background: var(--bg); }
.btn-ghost { background: transparent; color: var(--text); height: 36px; padding: 0 var(--space-4); }
.btn-ghost:hover { background: var(--border); }
.btn-link { background: transparent; color: var(--text-2); padding: 0 var(--space-3); }
.btn-link:hover { color: var(--text); }

.features { padding: 0 0 var(--space-24); }
.feature-grid { display: grid; gap: var(--space-4); }
@media (min-width: 768px) { .feature-grid { grid-template-columns: repeat(3, 1fr); gap: var(--space-6); } }

.card { display: grid; align-content: start; gap: var(--space-3); padding: var(--space-6); background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-xl); box-shadow: var(--shadow-raised); }
.card h2 { font-size: 22px; line-height: 1.25; font-weight: 500; }
.card p { color: var(--text-2); font-size: 16px; }
.icon { width: 24px; height: 24px; margin-bottom: var(--space-2); fill: none; stroke: var(--text); stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }

@keyframes enter { from { opacity: 0; transform: translateY(8px); } }
@media (prefers-reduced-motion: reduce) { .hero-copy { animation: none; } .btn { transition: none; } }
</style>
