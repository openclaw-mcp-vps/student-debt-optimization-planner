export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <h1 className="text-4xl font-bold text-[#58a6ff] mb-4">
          Optimize Your Student Loan Repayment
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Enter your loan details and instantly discover the repayment strategy that saves you the most money. Built for recent graduates and financial advisors.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg hover:bg-[#79b8ff] transition-colors"
        >
          Get Started — $5/mo
        </a>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-center text-[#c9d1d9] mb-8">Simple Pricing</h2>
        <div className="border border-[#30363d] rounded-xl p-8 max-w-sm mx-auto text-center bg-[#161b22]">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-[#c9d1d9] mb-1">$5</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-[#c9d1d9]">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited loan scenarios</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Avalanche &amp; snowball strategies</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Interest savings projections</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Exportable repayment schedule</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg hover:bg-[#79b8ff] transition-colors"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-center text-[#c9d1d9] mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-[#58a6ff] mb-2">What repayment strategies does it analyze?</h3>
            <p className="text-[#8b949e]">We calculate and compare the avalanche method (highest interest first), snowball method (lowest balance first), and standard equal payments — showing you exactly how much each saves.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-[#58a6ff] mb-2">Is my loan data secure?</h3>
            <p className="text-[#8b949e]">All calculations run in your browser session. We store only the data you choose to save, encrypted and never shared with third parties.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-[#58a6ff] mb-2">Can I cancel anytime?</h3>
            <p className="text-[#8b949e]">Yes. Cancel your subscription at any time from your account dashboard with no cancellation fees or penalties.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
