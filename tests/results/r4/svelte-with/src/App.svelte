<script>
  const go = () => alert('login');
</script>

<header class="nav">
  <div class="container nav-inner">
    <a class="logo" href="/" aria-label="FlowAI home">
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M3 6c4 0 4 4 7 4s3-4 7-4M3 13c4 0 4 4 7 4s3-4 7-4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
      </svg>
      FlowAI
    </a>
    <button class="btn btn-ghost" type="button" on:click={go}>Login</button>
  </div>
</header>

<main>
  <section class="hero container">
    <p class="badge">Introducing FlowAI 2.0</p>
    <h1>Run your team's workflow with AI</h1>
    <p class="lede">FlowAI takes over the repeat work so your team can stay productive and focused.</p>
    <div class="actions">
      <button class="btn btn-primary" type="button">Get started now</button>
      <button class="btn btn-secondary" type="button">Watch demo</button>
      <button class="btn btn-ghost" type="button">Pricing</button>
    </div>
  </section>

  <section class="features container" aria-label="Features">
    <article class="card">
      <svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" />
      </svg>
      <h3>Fast</h3>
      <p>Automations run as soon as work arrives, so your team is not waiting on a queue.</p>
    </article>
    <article class="card">
      <svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="5" y="10.5" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.75" />
        <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" />
      </svg>
      <h3>Secure</h3>
      <p>Your data stays protected, with access limited to the people who need it.</p>
    </article>
    <article class="card">
      <svg class="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 18 10 12l4 4 6-8M15 8h5v5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <h3>Growth</h3>
      <p>Spend less time on repeat tasks and more on the work that moves your team forward.</p>
    </article>
  </section>
</main>

<style>
  :global(:root) {
    --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
    --space-6: 24px; --space-8: 32px; --space-12: 48px; --space-16: 64px; --space-24: 96px;
    --radius-sm: 4px; --radius-md: 8px; --radius-lg: 12px;
    --bg: #0f1412; --surface: #161d1a; --raised: #1c2521;
    --text: #e8eeeb; --text-2: #a9b6b0; --text-3: #8a9892;
    --border: color-mix(in srgb, var(--text) 10%, transparent);
    --accent: #5fd4a0; --accent-hover: #7be0b3; --accent-ink: #08140e;
    --font-ui: Inter, 'Segoe UI', system-ui, -apple-system, sans-serif;
    --ease: cubic-bezier(0.22, 1, 0.36, 1); --dur-fast: 150ms;
    --fs-12: 0.75rem; --fs-14: 0.875rem; --fs-16: 1rem; --fs-18: 1.125rem; --fs-22: 1.375rem;
  }

  :global(*) { box-sizing: border-box; }
  :global(body) {
    margin: 0; background: var(--bg); color: var(--text);
    font-family: var(--font-ui); font-size: var(--fs-16); line-height: 1.6;
    -webkit-font-smoothing: antialiased;
  }
  :global(:focus-visible) { outline: 2px solid var(--accent); outline-offset: 3px; }

  .container { width: 100%; max-width: 1120px; margin-inline: auto; padding-inline: var(--space-4); }

  .nav { border-bottom: 1px solid var(--border); }
  .nav-inner { display: flex; align-items: center; justify-content: space-between; height: 64px; }
  .logo { display: inline-flex; align-items: center; gap: var(--space-2); color: var(--text); font-weight: 500; font-size: var(--fs-18); text-decoration: none; }
  .logo svg { color: var(--accent); }

  .hero { padding-block: var(--space-16) var(--space-12); max-width: 1120px; }
  .badge {
    display: inline-block; margin: 0 0 var(--space-6); padding: var(--space-1) var(--space-3);
    border: 1px solid var(--border); border-radius: var(--radius-sm);
    color: var(--text-2); font-size: var(--fs-14);
  }
  h1 {
    margin: 0 0 var(--space-4); max-width: 16ch;
    font-size: clamp(2.25rem, 6vw, 4rem); font-weight: 500; line-height: 1.1; letter-spacing: -0.02em;
  }
  .lede { margin: 0 0 var(--space-8); max-width: 56ch; color: var(--text-2); font-size: var(--fs-18); }

  .actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3); }
  .btn {
    min-height: 44px; padding: var(--space-3) var(--space-6);
    border: 1px solid transparent; border-radius: var(--radius-md);
    font: inherit; font-weight: 500; font-size: var(--fs-16); cursor: pointer;
    transition: background-color var(--dur-fast) var(--ease), border-color var(--dur-fast) var(--ease), color var(--dur-fast) var(--ease), opacity var(--dur-fast) var(--ease);
  }
  .btn:disabled { opacity: 0.5; cursor: not-allowed; }
  .btn-primary { background: var(--accent); color: var(--accent-ink); }
  .btn-primary:hover:not(:disabled) { background: var(--accent-hover); }
  .btn-primary:active:not(:disabled) { background: var(--accent); opacity: 0.85; }
  .btn-secondary { background: transparent; color: var(--text); border-color: var(--border); }
  .btn-secondary:hover:not(:disabled) { background: var(--surface); border-color: var(--text-3); }
  .btn-secondary:active:not(:disabled) { background: var(--raised); }
  .btn-ghost { background: transparent; color: var(--text-2); padding-inline: var(--space-4); }
  .btn-ghost:hover:not(:disabled) { color: var(--text); background: var(--surface); }
  .btn-ghost:active:not(:disabled) { background: var(--raised); }


  .features { display: grid; grid-template-columns: 1fr; gap: var(--space-4); padding-block: var(--space-12) var(--space-24); }
  .card {
    padding: var(--space-6); background: var(--surface);
    border: 1px solid var(--border); border-radius: var(--radius-lg);
  }
  .icon { display: block; margin-bottom: var(--space-4); color: var(--accent); }
  h3 { margin: 0 0 var(--space-2); font-size: var(--fs-22); font-weight: 500; line-height: 1.25; }
  .card p { margin: 0; color: var(--text-2); }

  @media (min-width: 768px) {
    .container { padding-inline: var(--space-6); }
    .features { grid-template-columns: repeat(3, 1fr); }
    .hero { padding-block: var(--space-24) var(--space-16); }
  }
  @media (min-width: 1024px) {
    .container { padding-inline: var(--space-8); }
  }
  @media (prefers-reduced-motion: reduce) {
    .btn { transition: none; }
  }
</style>
