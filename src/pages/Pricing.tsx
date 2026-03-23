import { useState } from "react"

export function Pricing() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [isAnnual, setIsAnnual] = useState(true)

  const faqs = [
    { q: "How secure is my randomization data?", a: "All standard kinetic output is fully encrypted. Pro and Enterprise tiers ensure your history never touches standard databases." },
    { q: "Can I cancel my subscription anytime?", a: "Yes, you can cancel at any time directly from your billing dashboard. Pro plans operate month-to-month by default." },
    { q: "Are there API rate limits?", a: "Yes, rate limits depend on your plan. Free tiers are limited to 10 requests per minute, while Pro and Enterprise plans enjoy significantly higher thresholds and burst capacity for intense kinetic processing." }
  ]

  return (
    <div className="w-full relative pb-32">
      {/* Header Section */}
      <section className="text-center mb-16 md:mb-24 px-6 max-w-7xl mx-auto pt-16">
        <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
          Pricing that scales <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#cc97ff] to-[#699cff]">with your chaos.</span>
        </h1>
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className={`font-label text-xs uppercase tracking-widest ${!isAnnual ? 'text-white' : 'text-on-surface-variant'} transition-colors cursor-pointer`} onClick={() => setIsAnnual(false)}>Monthly</span>
          <button 
            onClick={() => setIsAnnual(!isAnnual)}
            className="relative w-14 h-7 bg-surface-container-highest rounded-full p-1 transition-all cursor-pointer border border-outline-variant/30 hover:border-outline-variant/80"
          >
            <div className={`absolute top-0.5 w-5 h-5 bg-primary rounded-full shadow-[0_0_10px_rgba(204,151,255,0.5)] transition-all duration-300 ${isAnnual ? 'left-[30px]' : 'left-1'}`}></div>
          </button>
          <span className={`font-label text-xs uppercase tracking-widest ${isAnnual ? 'text-white' : 'text-on-surface-variant'} transition-colors cursor-pointer`} onClick={() => setIsAnnual(true)}>Annual</span>
          <span className="bg-tertiary/10 text-tertiary font-label text-[10px] px-2 py-0.5 rounded-full border border-tertiary/20 uppercase tracking-tighter">
            20% off
          </span>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-32 px-6 max-w-7xl mx-auto">
        {/* Free Tier */}
        <div className="glass-card p-8 rounded-lg flex flex-col h-full border border-outline-variant/15 hover:scale-[1.02] transition-transform duration-300">
          <div className="mb-8 h-24">
            <h3 className="font-headline text-2xl font-bold mb-2">Free</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold">$0</span>
              <span className="text-on-surface-variant font-label text-sm uppercase">/mo</span>
            </div>
          </div>
          <ul className="space-y-4 mb-10 flex-grow">
            <li className="flex items-center gap-3 text-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-secondary text-lg">check_circle</span>
              1,000 requests
            </li>
            <li className="flex items-center gap-3 text-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-secondary text-lg">check_circle</span>
              Basic tools
            </li>
            <li className="flex items-center gap-3 text-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-secondary text-lg">check_circle</span>
              Community support
            </li>
          </ul>
          <button className="w-full py-4 rounded font-label font-bold uppercase tracking-widest text-xs bg-surface-container-highest border border-outline-variant/30 hover:bg-surface-bright transition-colors mt-auto">
            Start Building
          </button>
        </div>

        {/* Pro Tier */}
        <div className="glass-card p-8 rounded-lg flex flex-col h-full neon-border-glow relative overflow-hidden md:scale-105 z-10 hover:scale-[1.07] transition-transform duration-300">
          <div className="absolute top-0 right-0 pricing-gradient px-4 py-1 font-label text-[10px] font-bold uppercase tracking-widest text-on-primary-container rounded-bl-lg">
            Recommended
          </div>
          <div className="mb-8 h-24">
            <h3 className="font-headline text-2xl font-bold mb-2">Pro</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold">${isAnnual ? '19' : '24'}</span>
              <span className="text-on-surface-variant font-label text-sm uppercase">/mo</span>
            </div>
            <p className="text-primary text-[10px] font-label uppercase mt-2 h-4">{isAnnual ? 'Billed annually' : 'Billed monthly'}</p>
          </div>
          <ul className="space-y-4 mb-10 flex-grow">
            <li className="flex items-center gap-3 text-sm">
              <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              50,000 requests
            </li>
            <li className="flex items-center gap-3 text-sm">
              <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              Custom tools
            </li>
            <li className="flex items-center gap-3 text-sm">
              <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              Priority support
            </li>
            <li className="flex items-center gap-3 text-sm">
              <span className="material-symbols-outlined text-primary text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              API access
            </li>
          </ul>
          <button disabled className="w-full py-4 rounded font-label font-bold uppercase tracking-widest text-xs bg-surface-container-highest border border-outline-variant/30 text-outline-variant opacity-70 cursor-not-allowed mt-auto">
            Coming Soon
          </button>
        </div>

        {/* Enterprise Tier */}
        <div className="glass-card p-8 rounded-lg flex flex-col h-full border border-outline-variant/15 hover:scale-[1.02] transition-transform duration-300">
          <div className="mb-8 h-24">
            <h3 className="font-headline text-2xl font-bold mb-2">Enterprise</h3>
            <div className="flex items-baseline gap-1 pt-2">
              <span className="text-3xl font-extrabold uppercase tracking-tighter">Contact Us</span>
            </div>
          </div>
          <ul className="space-y-4 mb-10 flex-grow">
            <li className="flex items-center gap-3 text-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-secondary text-lg">check_circle</span>
              Unlimited requests
            </li>
            <li className="flex items-center gap-3 text-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-secondary text-lg">check_circle</span>
              White-labeling
            </li>
            <li className="flex items-center gap-3 text-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-secondary text-lg">check_circle</span>
              Dedicated support
            </li>
            <li className="flex items-center gap-3 text-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-secondary text-lg">check_circle</span>
              Custom SLAs
            </li>
          </ul>
          <button className="w-full py-4 rounded font-label font-bold uppercase tracking-widest text-xs bg-surface-container-highest border border-outline-variant/30 hover:bg-surface-bright transition-colors mt-auto">
            Talk to Sales
          </button>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="mb-32 overflow-hidden px-6 max-w-7xl mx-auto">
        <h2 className="font-headline text-3xl font-bold mb-12 text-center">Feature Breakdown</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-outline-variant/20">
                <th className="py-6 font-label text-xs uppercase tracking-widest text-on-surface-variant">Features</th>
                <th className="py-6 font-label text-xs uppercase tracking-widest text-on-surface-variant text-center">Free</th>
                <th className="py-6 font-label text-xs uppercase tracking-widest text-primary text-center">Pro</th>
                <th className="py-6 font-label text-xs uppercase tracking-widest text-on-surface-variant text-center">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/10">
              <tr>
                <td className="py-6 font-medium">API Access</td>
                <td className="py-6 text-center text-on-surface-variant">Read-only</td>
                <td className="py-6 text-center"><span className="material-symbols-outlined text-primary">check</span></td>
                <td className="py-6 text-center"><span className="material-symbols-outlined text-secondary">check</span></td>
              </tr>
              <tr>
                <td className="py-6 font-medium">Custom Seeds</td>
                <td className="py-6 text-center text-on-surface-variant"><span className="material-symbols-outlined text-outline">close</span></td>
                <td className="py-6 text-center"><span className="material-symbols-outlined text-primary">check</span></td>
                <td className="py-6 text-center"><span className="material-symbols-outlined text-secondary">check</span></td>
              </tr>
              <tr>
                <td className="py-6 font-medium">Team Roles</td>
                <td className="py-6 text-center text-on-surface-variant">1 User</td>
                <td className="py-6 text-center">Up to 10</td>
                <td className="py-6 text-center">Unlimited</td>
              </tr>
              <tr>
                <td className="py-6 font-medium">Advanced Analytics</td>
                <td className="py-6 text-center text-on-surface-variant"><span className="material-symbols-outlined text-outline">close</span></td>
                <td className="py-6 text-center"><span className="material-symbols-outlined text-primary">check</span></td>
                <td className="py-6 text-center"><span className="material-symbols-outlined text-secondary">check</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto mb-32 px-6">
        <h2 className="font-headline text-3xl font-bold mb-12 text-center uppercase tracking-tighter">Frequently Asked</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className={`bg-surface-container-low p-6 rounded-lg border ${openFaq === i ? 'border-primary/30 bg-surface-container' : 'border-outline-variant/10'} transition-all`}>
              <div className="flex justify-between items-center cursor-pointer mb-2" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <span className={`font-medium text-lg ${openFaq === i ? 'text-primary' : 'text-white'}`}>{faq.q}</span>
                <span className={`material-symbols-outlined transition-colors ${openFaq === i ? 'text-primary' : 'hover:text-primary'}`}>
                  {openFaq === i ? 'remove' : 'add'}
                </span>
              </div>
              {openFaq === i && (
                <p className="text-on-surface-variant text-sm leading-relaxed mt-4 animate-in fade-in slide-in-from-top-2">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative rounded-lg overflow-hidden p-12 md:p-24 text-center bg-surface-container max-w-7xl mx-auto mb-16">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 30%, #cc97ff 0%, transparent 50%), radial-gradient(circle at 80% 70%, #699cff 0%, transparent 50%)" }}></div>
        <div className="relative z-10">
          <h2 className="font-headline text-4xl md:text-5xl font-extrabold mb-8">Ready to randomize?</h2>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <button className="pricing-gradient text-on-primary-container px-10 py-4 rounded font-bold text-lg hover:brightness-110 transition-all scale-95 active:scale-90 shadow-[0_0_30px_rgba(204,151,255,0.3)]">
              Initialize Account
            </button>
            <button className="px-10 py-4 rounded font-label text-xs font-bold uppercase tracking-widest border border-outline-variant/50 hover:bg-surface-variant transition-colors">
              Documentation
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
