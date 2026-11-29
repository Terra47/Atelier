const btn =
  'inline-flex h-11 items-center justify-center rounded-md px-6 text-[14px] font-medium transition-[color,background-color,border-color] duration-150 ease-product disabled:opacity-50 disabled:pointer-events-none';

const icons = {
  fast: <path d="M13 3 5 13h6l-1 8 8-10h-6l1-8Z" />,
  secure: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  growth: <path d="M4 18 10 12l4 4 6-8M15 8h5v5" />,
};

const features = [
  { key: 'fast', title: 'Fast', text: 'Routine steps run on their own, so your team spends its time on the work that needs people.' },
  { key: 'secure', title: 'Secure', text: 'Access is controlled per workspace, and your data stays yours.' },
  { key: 'growth', title: 'Growth', text: 'Workflows that fit a team of five keep working when the team grows to fifty.' },
];

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <header className="border-b border-border">
        <nav
          aria-label="Main"
          className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-4 md:px-8"
        >
          <a href="#top" className="flex items-center gap-2 text-[18px] font-medium tracking-[-0.01em]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
            FlowAI
          </a>
          <button
            type="button"
            onClick={() => alert('login')}
            className={`${btn} h-9 border border-border bg-surface px-4 text-text hover:border-text-3 active:bg-bg`}
          >
            Login
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="mx-auto max-w-[1120px] px-4 pb-16 pt-16 md:px-8 md:pb-24 md:pt-24">
          <div className="enter max-w-[760px]">
            <p className="rule-label text-[14px] font-medium text-accent">Introducing FlowAI 2.0</p>
            <h1 className="mt-6 text-[clamp(36px,6vw,64px)] font-medium leading-[1.08] tracking-[-0.025em]">
              Run your workflow with AI that does the routine work
            </h1>
            <p className="mt-6 max-w-[560px] text-[18px] leading-[1.6] text-text-2">
              FlowAI takes the repetitive steps off your team&rsquo;s plate so projects keep moving.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                className={`${btn} bg-accent text-accent-ink hover:bg-accent-hover active:bg-accent-hover`}
              >
                Get started
              </button>
              <button
                type="button"
                className={`${btn} border border-border bg-surface text-text hover:border-text-3 active:bg-bg`}
              >
                Watch demo
              </button>
              <button
                type="button"
                className="inline-flex h-11 items-center px-3 text-[14px] font-medium text-text-2 transition-colors duration-150 ease-product hover:text-text"
              >
                Pricing
              </button>
            </div>
          </div>
        </section>

        <section aria-label="Features" className="border-t border-border">
          <div className="mx-auto grid max-w-[1120px] gap-4 px-4 py-16 md:grid-cols-3 md:gap-6 md:px-8 md:py-24">
            {features.map(({ key, title, text }) => (
              <article
                key={key}
                className="rounded-xl border border-border bg-surface p-6 shadow-raised"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-accent"
                >
                  {icons[key]}
                </svg>
                <h3 className="mt-4 text-[18px] font-medium">{title}</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-text-2">{text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
