<script>
  const go = () => alert('login');
</script>

<div>
<div class="nav"><div class="logo">✨ FlowAI</div><div on:click={go}>Login</div></div>
<div class="hero">
  <span class="badge">New ✨ Introducing FlowAI 2.0</span>
  <h1>Supercharge your workflow with AI-powered magic!!</h1>
  <p>Unlock seamless productivity. Trusted by 10,000+ teams worldwide 🚀</p>
  <button class="btn">Get started now!</button>
  <button class="btn">Watch demo</button>
  <button class="btn">Pricing</button>
  <img src="/hero-orb.png">
</div>
<div class="features">
  <div class="card"><h3>⚡ Fast</h3><p>Lorem ipsum dolor sit amet.</p></div>
  <div class="card"><h3>🔒 Secure</h3><p>Lorem ipsum dolor sit amet.</p></div>
  <div class="card"><h3>📈 Growth</h3><p>Lorem ipsum dolor sit amet.</p></div>
</div>
</div>

<style>:global(body) { margin: 0; font-family: Inter, sans-serif; background: linear-gradient(135deg, #0f0c29, #302b63, #24243e); color: #e9d5ff; }
:global(.nav) { display: flex; justify-content: space-between; padding: 13px 31px; }
:global(.logo) { font-weight: 900; font-size: 22px; background: linear-gradient(90deg, #a855f7, #ec4899); -webkit-background-clip: text; background-clip: text; color: transparent; }
:global(.badge) { display: inline-block; padding: 7px 14px; border-radius: 9999px; background: rgba(168,85,247,.2); box-shadow: 0 0 24px rgba(168,85,247,.6); animation: pulse 2s infinite; font-size: 11px; text-transform: uppercase; letter-spacing: .2em; }
:global(.hero) { text-align: center; padding: 97px 23px; }
:global(h1) { font-size: 56px; font-weight: 800; background: linear-gradient(90deg, #6366f1, #ec4899); -webkit-background-clip: text; background-clip: text; color: transparent; }
:global(.btn) { padding: 14px 29px; border: 2px solid #a855f7; border-radius: 9999px; background: linear-gradient(90deg, #7c3aed, #db2777); color: #fff; outline: none; transition: all .3s; box-shadow: 0 0 30px rgba(236,72,153,.5); }
:global(.btn):hover { transform: scale(1.1); }
:global(.features) { display: flex; gap: 19px; padding: 41px; }
:global(.card) { flex: 1; padding: 22px; border-radius: 9999px; background: rgba(255,255,255,.08); box-shadow: 0 8px 40px rgba(139,92,246,.4); }
  @keyframes pulse { 50% { opacity: .4 } }
</style>
