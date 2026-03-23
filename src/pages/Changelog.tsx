import { motion } from "framer-motion"
import { DocsLayout } from "../components/layout/DocsLayout"
import { useState } from "react"

const section = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
}

const releases = [
  {
    version: "v2.4.0", date: "RELEASED OCT 24, 2023", title: "The Entropy Protocol Update",
    icon: "auto_awesome", highlight: true, color: "primary",
    bullets: [
      "Advanced Dice Roller: New physics-based weighting engine for hyper-realistic results.",
      "Smart Giveaway Logic: AI-driven fraud detection for verifiable fairness.",
      "Performance Optimizations: Reduced latency by 45% using our new Kinetic core.",
    ],
    tags: [],
  },
  {
    version: "v2.3.9", date: "RELEASED OCT 12, 2023", title: "Stability Patch",
    icon: "shield", highlight: false, color: "secondary",
    bullets: ["This minor release focuses on system reliability and refining the user experience across mobile devices."],
    tags: ["FIX: OVERFLOW BUG", "PATCH: AUTH TIMEOUT"],
  },
  {
    version: "v2.3.0", date: "RELEASED SEPT 18, 2023", title: "Infrastructure Overhaul",
    icon: "dns", highlight: false, color: "tertiary",
    bullets: ["Migration to edge-computed entropy nodes completed."],
    tags: [],
  },
]

export function Changelog() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) setSubscribed(true)
  }

  return (
    <DocsLayout activeTab="docs">
      <main className="mt-16 flex-1 pb-4">
        {/* Hero */}
        <motion.section custom={0} variants={section} initial="hidden" animate="visible" className="py-20 text-center px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="font-label text-[10px] uppercase tracking-widest text-primary">● CURRENT RELEASE · v2.4.0</span>
          </div>
          <h1 className="font-headline text-5xl md:text-7xl font-black tracking-tighter leading-tight mb-6">
            What's New <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#cc97ff] to-[#699cff]">in the Ether.</span>
          </h1>
          <p className="text-on-surface-variant text-lg max-w-xl mx-auto">
            Tracing the evolution of randomness. Every update is a step towards perfect digital entropy.
          </p>
        </motion.section>

        {/* Timeline */}
        <section className="max-w-4xl mx-auto px-6 pb-24">
          <div className="relative">
            <div className="absolute left-1/2 md:left-[180px] top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-secondary/20 to-transparent -translate-x-1/2 md:translate-x-0 pointer-events-none"></div>
            <div className="space-y-20">
              {releases.map((release, i) => (
                <motion.div key={i} custom={i + 1} variants={section} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }} className="relative flex flex-col md:flex-row gap-6 md:gap-12">
                  <div className="md:w-[180px] md:text-right flex-shrink-0 pt-1">
                    <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-1">{release.date}</p>
                    <p className="font-headline text-2xl font-black text-on-surface">{release.version}</p>
                  </div>
                  <div className={`hidden md:block absolute left-[180px] top-2 w-3 h-3 rounded-full border-2 border-${release.color} bg-surface -translate-x-1/2 z-10 shadow-[0_0_10px_rgba(204,151,255,0.5)]`}></div>
                  <div className={`flex-1 rounded-xl p-7 border ${release.highlight ? 'bg-surface-container border-primary/30 shadow-[0_0_30px_-10px_rgba(204,151,255,0.3)]' : 'bg-surface-container-low border-outline-variant/10'}`}>
                    <div className="flex items-start gap-3 mb-4">
                      <span className={`material-symbols-outlined text-xl text-${release.color}`}>{release.icon}</span>
                      <h3 className="font-headline text-xl font-bold">{release.title}</h3>
                    </div>
                    <ul className="space-y-2 mb-4">
                      {release.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-on-surface-variant">
                          <span className={`text-${release.color} mt-1`}>•</span>{b}
                        </li>
                      ))}
                    </ul>
                    {release.highlight && (
                      <button className="mt-2 px-5 py-2 bg-primary/10 text-primary border border-primary/30 rounded-full font-label text-xs uppercase tracking-widest hover:bg-primary/20 transition-all">
                        Read More
                      </button>
                    )}
                    {release.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {release.tags.map((tag, k) => (
                          <span key={k} className="px-2 py-0.5 bg-surface-container-high text-on-surface-variant font-label text-[10px] rounded border border-outline-variant/20">{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Subscribe */}
        <motion.section custom={4} variants={section} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-2xl mx-auto px-6 pb-24">
          <div className="bg-surface-container rounded-2xl p-12 text-center border border-outline-variant/10 shadow-[inset_0_0_60px_rgba(204,151,255,0.03)]">
            <span className="material-symbols-outlined text-primary text-4xl mb-6 block">mail</span>
            <h2 className="font-headline text-3xl font-extrabold mb-3">Stay Updated</h2>
            <p className="text-on-surface-variant mb-8 text-sm max-w-md mx-auto">Be the first to know when we push new algorithms to the ether. No noise, just raw data.</p>
            {subscribed ? (
              <div className="flex items-center justify-center gap-3 text-primary font-label text-sm">
                <span className="material-symbols-outlined">check_circle</span>
                You're subscribed to the Kinetic Ether.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto">
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email"
                  className="flex-1 bg-surface-container-low border border-outline-variant/20 rounded px-4 py-3 text-sm text-white placeholder:text-on-surface-variant focus:outline-none focus:border-primary/50 transition-colors" />
                <button type="submit" className="px-6 py-3 bg-gradient-to-r from-[#cc97ff] to-[#699cff] text-on-primary-fixed font-bold rounded hover:brightness-110 transition-all whitespace-nowrap">Subscribe</button>
              </form>
            )}
            <p className="font-label text-[10px] text-on-surface-variant/50 mt-4 uppercase tracking-widest">Join 10k+ developers signed up to the kinetic ether.</p>
          </div>
        </motion.section>
      </main>
    </DocsLayout>
  )
}
