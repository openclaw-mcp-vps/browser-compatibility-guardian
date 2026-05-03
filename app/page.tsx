export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Web Testing Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Browser Compatibility Guardian
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Automated compatibility testing across mainstream and alternative browsers — Chrome, Firefox, Safari, Pale Moon, Waterfox, and more. Get detailed reports in minutes.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Testing — $19/mo
        </a>
        <div className="mt-10 grid grid-cols-3 gap-4 text-center text-sm">
          {["10+ Browsers", "Instant Reports", "CI/CD Ready"].map((f) => (
            <div key={f} className="bg-[#161b22] border border-[#30363d] rounded-lg py-3 px-2 text-[#58a6ff] font-medium">{f}</div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] text-sm mb-6">/month · cancel anytime</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited URL submissions",
              "10+ browser engines tested",
              "Mainstream + alternative browsers",
              "Detailed compatibility reports",
              "Screenshot diffs per browser",
              "CI/CD webhook integration",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-5">
          {[
            {
              q: "Which browsers are supported?",
              a: "We test across Chrome, Firefox, Safari, Edge, Brave, Pale Moon, Waterfox, and more — covering both mainstream and niche browser engines."
            },
            {
              q: "How long does a compatibility test take?",
              a: "Most reports are ready within 2–5 minutes depending on page complexity. You'll receive a full breakdown per browser with screenshots and error logs."
            },
            {
              q: "Can I integrate this into my CI/CD pipeline?",
              a: "Yes. Every plan includes webhook support so you can trigger tests automatically on deploy and fail builds when compatibility issues are detected."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#484f58] text-xs pb-8">
        © {new Date().getFullYear()} Browser Compatibility Guardian · $19/mo
      </footer>
    </main>
  );
}
