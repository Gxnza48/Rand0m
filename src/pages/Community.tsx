import { motion } from "framer-motion"
import { DocsLayout } from "../components/layout/DocsLayout"
import { Link } from "react-router-dom"

const section = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] },
  }),
}

const platforms = [
  {
    icon: <i className="devicon-discord-plain text-primary text-3xl"></i>,
    title: "Discord Server", color: "primary",
    desc: "24/7 support, live randomization streams, and real-time developer help.",
    cta: "JOIN 11K MEMBERS", href: "https://discord.com",
  },
  {
    icon: <i className="devicon-github-original text-secondary text-3xl"></i>,
    title: "GitHub", color: "secondary",
    desc: "Contribute to the core engine and explore our SDKs.",
    cta: "REPOSITORY", href: "https://github.com/Gxnza48/Rand0m",
  },
  {
    icon: <span className="material-symbols-outlined text-tertiary text-3xl">forum</span>,
    title: "Community Forum", color: "tertiary",
    desc: "In-depth technical discussions, feature requests, and showcasing.",
    cta: "START BROWSING", href: "#",
  },
]

const showcase = [
  { name: "LootBoxer", desc: "Massively scalable rewards engine for Web3 gaming platforms.", tags: ["GAMING", "API V1"], img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&q=80" },
  { name: "TourneyPro", desc: "Automated bracket generation using entropy-based seed balancing.", tags: ["ESPORTS", "NO CODE"], img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&q=80" },
  { name: "GiveawayBot", desc: "Proof-of-Entropy verification for large scale social giveaways.", tags: ["SOCIAL", "VERIFIED"], img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&q=80" },
]

const guidelines = [
  { icon: "handshake", title: "Be Respectful", desc: "Support fellow developers with constructive feedback and kindness." },
  { icon: "security", title: "Safe Workspace", desc: "Keep interactions professional and inclusive for everyone." },
  { icon: "balance", title: "Stay Ethical", desc: "Use randomization responsibly in all production environments." },
  { icon: "attribution", title: "Proper Attribution", desc: "Give credit where credit is due when utilizing shared community logic." },
]

export function Community() {
  return (
    <DocsLayout activeTab="account">
      <main className="mt-16 flex-1">
        {/* Hero */}
        <motion.section custom={0} variants={section} initial="hidden" animate="visible" className="py-24 text-center px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(204,151,255,0.05)_0%,transparent_70%)] pointer-events-none"></div>
          <p className="font-label text-[10px] uppercase tracking-[0.4em] text-primary mb-6">— The Kinetic Ether —</p>
          <h1 className="font-headline text-5xl md:text-7xl font-black tracking-tighter leading-tight mb-6">
            Join the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#cc97ff] to-[#699cff]">Random</span>
            <br />Revolution.
          </h1>
          <p className="text-on-surface-variant text-lg max-w-lg mx-auto mb-10">
            Connect with developers, creators, and enthusiasts building the future of algorithmic probability.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="https://discord.com" target="_blank" rel="noreferrer" className="px-8 py-4 bg-gradient-to-r from-[#cc97ff] to-[#699cff] text-on-primary-fixed font-bold rounded-xl hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(204,151,255,0.3)]">
              Enter the Forum
            </a>
            <Link to="/docs" className="px-8 py-4 bg-surface-container border border-outline-variant/20 font-bold rounded-xl hover:bg-surface-bright transition-all">
              View Docs
            </Link>
          </div>
        </motion.section>

        {/* Platform Cards */}
        <motion.section custom={1} variants={section} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-5xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {platforms.map((p, i) => (
              <a key={i} href={p.href} target="_blank" rel="noreferrer" className={`group p-8 bg-surface-container rounded-xl border border-outline-variant/10 hover:border-${p.color}/30 hover:-translate-y-1 transition-all`}>
                <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center mb-5">{p.icon}</div>
                <h3 className="font-headline text-xl font-bold mb-2">{p.title}</h3>
                <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">{p.desc}</p>
                <span className={`font-label text-[11px] uppercase tracking-widest text-${p.color} flex items-center gap-2 group-hover:gap-3 transition-all`}>
                  {p.cta} <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </a>
            ))}
          </div>
        </motion.section>

        {/* Developer Showcase */}
        <motion.section custom={2} variants={section} initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-5xl mx-auto px-6 pb-24">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="font-label text-[10px] uppercase tracking-widest text-primary mb-1">BUILT WITH RAND0M</p>
              <h2 className="font-headline text-3xl font-bold">Developer Showcase</h2>
            </div>
            <button className="font-label text-[11px] uppercase tracking-widest text-on-surface-variant border border-outline-variant/20 px-4 py-2 rounded-full hover:border-primary/40 hover:text-primary transition-all flex items-center gap-2">
              SUBMIT PROJECT <span className="material-symbols-outlined text-sm">add</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {showcase.map((project, i) => (
              <div key={i} className="group bg-surface-container rounded-xl border border-outline-variant/10 overflow-hidden hover:border-primary/30 hover:-translate-y-1 transition-all cursor-pointer">
                <div className="relative h-40 overflow-hidden">
                  <img src={project.img} alt={project.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60" />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container to-transparent"></div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-white mb-1">{project.name}</h3>
                  <p className="text-on-surface-variant text-xs leading-relaxed mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, j) => (
                      <span key={j} className="px-2 py-0.5 bg-surface-container-high border border-outline-variant/20 font-label text-[10px] rounded text-on-surface-variant">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Community Guidelines */}
        <motion.section custom={3} variants={section} initial="hidden" whileInView="visible" viewport={{ once: true }} className="pb-24 px-6">
          <div className="max-w-3xl mx-auto bg-surface-container rounded-2xl p-10 md:p-14 border border-outline-variant/10">
            <h2 className="font-headline text-3xl font-extrabold text-center mb-3">Community Guidelines</h2>
            <p className="text-on-surface-variant text-center text-sm mb-10">We foster an environment of creative exploration and technical excellence.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {guidelines.map((g, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-primary text-lg">{g.icon}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white mb-1">{g.title}</h4>
                    <p className="text-on-surface-variant text-xs leading-relaxed">{g.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      </main>
    </DocsLayout>
  )
}
