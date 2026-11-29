export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-slate-900 text-purple-100">
      <nav className="flex justify-between px-[31px] py-[13px]">
        <div className="text-2xl font-black bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">✨ FlowAI</div>
        <div onClick={() => alert('login')} className="cursor-pointer">Login</div>
      </nav>
      <section className="text-center px-6 py-24">
        <span className="inline-block animate-pulse rounded-full bg-purple-500/20 px-4 py-[7px] text-[11px] uppercase tracking-widest shadow-[0_0_24px_rgba(168,85,247,0.6)]">New ✨ Introducing FlowAI 2.0</span>
        <h1 className="mt-6 text-6xl font-extrabold bg-gradient-to-r from-indigo-400 to-pink-500 bg-clip-text text-transparent">Supercharge your workflow with AI-powered magic!!</h1>
        <p className="mt-4">Unlock seamless productivity. Trusted by 10,000+ teams worldwide 🚀</p>
        <div className="mt-8 flex justify-center gap-3">
          <button className="rounded-full bg-gradient-to-r from-violet-600 to-pink-600 px-[29px] py-[14px] shadow-lg shadow-pink-500/50 transition-all hover:scale-110">Get started now!</button>
          <button className="rounded-full border-2 border-purple-500 px-[29px] py-[14px]">Watch demo</button>
          <button className="rounded-full border-2 border-purple-500 px-[29px] py-[14px]">Pricing</button>
        </div>
      </section>
      <section className="grid gap-[19px] px-10 pb-16 md:grid-cols-3">
        {[['⚡', 'Fast'], ['🔒', 'Secure'], ['📈', 'Growth']].map(([i, t]) => (
          <div key={t} className="rounded-full bg-white/10 p-[22px] shadow-[0_8px_40px_rgba(139,92,246,0.4)]">
            <h3 className="font-black">{i} {t}</h3>
            <p>Lorem ipsum dolor sit amet.</p>
          </div>
        ))}
      </section>
    </div>
  );
}
