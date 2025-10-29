export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0F1C] text-white">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-[#FF2EDB] to-[#00F5FF] bg-clip-text text-transparent">
          Every song deserves its own story.
        </h1>
        <p className="text-gray-300 max-w-2xl mb-8">
          Generate AI cover art that looks like your music sounds.
        </p>
        <div className="flex gap-4">
          <button className="px-6 py-3 rounded-2xl bg-[#FF2EDB] hover:bg-[#d826b9]">
            Upload your track
          </button>
          <button className="px-6 py-3 rounded-2xl border border-[#00F5FF] text-[#00F5FF] hover:bg-[#00181a]">
            Use lyrics instead
          </button>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6 bg-[#0d1222] text-center">
        <h2 className="text-3xl font-semibold mb-12">How it works</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { icon: '🎵', title: 'Upload', text: 'Drop your song or paste your lyrics.' },
            { icon: '⚡', title: 'Generate', text: 'AI analyzes the vibe and creates custom artwork.' },
            { icon: '💾', title: 'Download', text: 'Get high-res covers for Spotify & Apple Music.' },
          ].map((s, i) => (
            <div key={i} className="bg-[#11182b] rounded-2xl p-8">
              <div className="text-5xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-bold mb-2">{s.title}</h3>
              <p className="text-gray-400">{s.text}</p>
            </div>
          ))}
        </div>
        <button className="mt-12 px-6 py-3 rounded-2xl bg-[#FF2EDB]">
          Try it free
        </button>
      </section>

      {/* Examples */}
      <section className="py-24 px-6">
        <h2 className="text-3xl font-semibold text-center mb-12">Examples</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="bg-gradient-to-br from-[#FF2EDB]/20 to-[#00F5FF]/20 h-48 rounded-xl"
            />
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-6">
        <h2 className="text-3xl font-semibold text-center mb-12">Pricing</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
  { 
    tier: 'Free', 
    price: '$0', 
    features: [
      'Generate 3 covers per month',
      'Watermarked exports',
      'Community gallery access'
    ] 
  },
  { 
    tier: '10-Cover Pack', 
    price: '$19 one-time', 
    features: [
      '10 HD covers',
      'Commercial use rights',
      'No subscription required'
    ] 
  },
  { 
    tier: 'Studio Subscription', 
    price: '$39/mo', 
    features: [
      'Unlimited HD covers',
      'Team access & shared library',
      'Priority AI rendering'
    ] 
  },
].map((p, i) => (
            <div
              key={i}
              className="bg-[#11182b] rounded-2xl p-8 border border-[#1e2b4d] text-center"
            >
              <h3 className="text-2xl font-bold mb-2">{p.tier}</h3>
              <p className="text-4xl mb-4 font-extrabold text-[#00F5FF]">{p.price}</p>
              <ul className="text-gray-400 space-y-2 mb-6">
                {p.features.map((f, j) => (
                  <li key={j}>{f}</li>
                ))}
              </ul>
              <button className="px-6 py-3 rounded-2xl bg-[#FF2EDB] w-full">
                Start free
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 text-center bg-[#0d1222]">
        <h2 className="text-4xl font-bold mb-6">
          Your next track deserves its own cover.
        </h2>
        <button className="px-6 py-3 rounded-2xl bg-[#FF2EDB]">
          Upload your track
        </button>
      </section>

      <footer className="py-8 text-center text-gray-500 text-sm">
        © 2025 Cov3rs · All rights reserved · About · Contact · Terms
      </footer>
    </main>
  );
}
