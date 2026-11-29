const icons = {
  Fast: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
  Secure: <path d="M12 3 5 6v5c0 4.5 3 8.2 7 10 4-1.8 7-5.5 7-10V6l-7-3Zm-1 11-3-3 1.4-1.4L11 11.2l3.6-3.6L16 9l-5 5Z" />,
  Growth: <path d="M4 19V9h3v10H4Zm6.5 0V5h3v14h-3ZM17 19v-7h3v7h-3Z" />,
};

const features = ['Fast', 'Secure', 'Growth'];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 antialiased [font-family:Inter,ui-sans-serif,system-ui,-apple-system,'Segoe_UI',sans-serif]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,rgba(99,102,241,0.22),transparent)]" />

      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-white">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo-500 text-white">
            <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 h-[18px] w-[18px]" fill="currentColor"><path d="m12 2 2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2Z" /></svg>
          </span>
          FlowAI
        </div>
        <button
          onClick={() => alert('login')}
          className="rounded-lg px-4 py-2 text-sm font-medium text-slate-200 ring-1 ring-white/10 transition hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
        >
          Login
        </button>
      </nav>

      <main className="relative">
        <section className="mx-auto max-w-4xl px-6 pb-24 pt-20 text-center sm:pt-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3.5 py-1.5 text-xs font-medium text-indigo-200">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
            New · Introducing FlowAI 2.0
          </span>
          <h1 className="mt-7 text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl">
            Supercharge your workflow with AI-powered magic!!
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-slate-400">
            Unlock seamless productivity. Trusted by 10,000+ teams worldwide
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button className="w-full rounded-lg bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 sm:w-auto">
              Get started now!
            </button>
            <button className="w-full rounded-lg px-6 py-3 text-sm font-semibold text-slate-100 ring-1 ring-white/15 transition hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 sm:w-auto">
              Watch demo
            </button>
            <button className="w-full rounded-lg px-6 py-3 text-sm font-semibold text-slate-400 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300 sm:w-auto">
              Pricing
            </button>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-5 px-6 pb-28 md:grid-cols-3">
          {features.map((t) => (
            <div key={t} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-indigo-400/30 hover:bg-white/[0.05]">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-indigo-500/15 text-indigo-300">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">{icons[t]}</svg>
              </span>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">{t}</h3>
              <p className="mt-2 leading-relaxed text-slate-400">Lorem ipsum dolor sit amet.</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
