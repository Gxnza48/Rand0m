import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { DocsLayout } from "../components/layout/DocsLayout"

const section = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
}

export function Docs() {
  return (
    <DocsLayout activeTab="docs">
      {/* Sidebar */}
      <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-[#131313] hidden md:flex flex-col p-4 gap-2 overflow-y-auto z-40 border-r border-[#262626]/20">
        <div className="mb-6 px-4">
          <h3 className="font-label uppercase tracking-widest text-[11px] text-[#cc97ff]">Documentation</h3>
          <p className="font-label text-[10px] text-[#adaaaa]">v2.4.0-stable</p>
        </div>
        <div className="space-y-1">
          {[
            { icon: "rocket_launch", label: "Getting Started", href: "#getting-started" },
            { icon: "code", label: "API Reference", href: "#api-reference" },
            { icon: "terminal", label: "SDKs", href: "#" },
            { icon: "menu_book", label: "Guides", href: "#" },
          ].map((item) => (
            <a key={item.label} href={item.href} className="flex items-center gap-3 px-4 py-3 text-[#adaaaa] hover:bg-[#1a1919]/50 hover:text-[#cc97ff] rounded-2xl transition-all font-label uppercase tracking-widest text-[11px]">
              <span className="material-symbols-outlined text-base">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </div>
        <div className="mt-8 mb-2 px-4">
          <h3 className="font-label uppercase tracking-widest text-[11px] text-on-surface-variant">Core API</h3>
        </div>
        <div className="space-y-1">
          {["Number Generator", "Shuffle Logic", "Dice Rolls"].map((label) => (
            <a key={label} className="px-4 py-2 text-[#adaaaa] hover:text-[#cc97ff] block text-xs font-medium transition-colors" href="#">{label}</a>
          ))}
        </div>
        <div className="mt-auto pt-6 space-y-1 border-t border-outline-variant/10">
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-[#adaaaa] hover:bg-[#1a1919]/50 rounded-2xl transition-all font-label uppercase tracking-widest text-[11px]">
            <span className="material-symbols-outlined text-base">help_outline</span>Support
          </a>
          <a href="#" className="flex items-center gap-3 px-4 py-3 text-[#adaaaa] hover:bg-[#1a1919]/50 rounded-2xl transition-all font-label uppercase tracking-widest text-[11px]">
            <span className="material-symbols-outlined text-base">chat_bubble_outline</span>Feedback
          </a>
          <div className="mt-4 px-2">
            <Link to="/pricing" className="w-full flex items-center justify-center py-3 bg-surface-container-highest text-[#cc97ff] rounded-2xl font-label text-[10px] tracking-widest uppercase border border-primary/20 hover:bg-primary/5 transition-all">
              Request API Key
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="md:ml-64 mt-16 p-7 md:p-14 lg:p-20">
        <div className="max-w-4xl mx-auto space-y-20">

          {/* Hero */}
          <motion.header custom={0} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={section} className="space-y-4 pt-8 md:pt-0">
            <h1 className="font-headline text-5xl md:text-6xl font-extrabold tracking-tighter text-on-surface">Documentation</h1>
            <p className="text-xl text-on-surface-variant max-w-2xl leading-relaxed">
              Learn how to integrate the <span className="text-secondary font-semibold">Kinetic Ether</span> into your applications with our comprehensive guides and API references.
            </p>
          </motion.header>

          {/* Getting Started */}
          <motion.section custom={1} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={section} className="space-y-8" id="getting-started">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-on-surface flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-label">01</span>
              Getting Started
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              <div className="p-7 bg-surface-container rounded-lg space-y-3 hover:scale-[1.02] transition-transform duration-300">
                <h3 className="font-bold text-on-surface">Install the SDK</h3>
                <p className="text-sm text-on-surface-variant">The fastest way to get started is by using our official Node.js or Python libraries.</p>
                <div className="bg-surface-container-low p-3 rounded font-label text-xs text-primary border border-outline-variant/10 select-all">
                  npm install @kinetic/ether-sdk
                </div>
              </div>
              <div className="p-7 bg-surface-container rounded-lg space-y-3 hover:scale-[1.02] transition-transform duration-300">
                <h3 className="font-bold text-on-surface">Obtain API Keys</h3>
                <p className="text-sm text-on-surface-variant">Generate your unique authentication token from the developer dashboard.</p>
                <Link to="/dashboard" className="text-secondary text-xs font-bold flex items-center gap-1 hover:underline">
                  Go to Dashboard <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          </motion.section>

          {/* Authentication */}
          <motion.section custom={2} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={section} className="space-y-6" id="authentication">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-on-surface flex items-center gap-3">
              <span className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center text-sm font-label">02</span>
              Authentication
            </h2>
            <p className="text-on-surface-variant leading-relaxed">
              All API requests must be authenticated using a Bearer token in the{" "}
              <code className="bg-surface-container-high px-2 py-0.5 rounded text-primary">Authorization</code>{" "}
              header. Keep your keys secure.
            </p>
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
              <div className="relative bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant/10 code-glow">
                <div className="flex items-center justify-between px-4 py-2 bg-surface-container-high border-b border-outline-variant/10">
                  <span className="font-label text-[10px] uppercase tracking-widest text-[#adaaaa]">Example Request</span>
                  <button
                    onClick={() => navigator.clipboard?.writeText(`curl -X GET "https://api.kineticether.io/v1/entropy" \\\n  -H "Authorization: Bearer YOUR_API_TOKEN" \\\n  -H "Content-Type: application/json"`)}
                    className="material-symbols-outlined text-sm text-[#adaaaa] cursor-pointer hover:text-on-surface transition-colors"
                  >content_copy</button>
                </div>
                <div className="p-6 font-label text-sm overflow-x-auto">
                  <pre className="text-[#f7f7ff] leading-7">
                    <span className="text-secondary">curl</span> -X GET <span className="text-tertiary">"https://api.kineticether.io/v1/entropy"</span> \{"\n"}
                    {"  "}-H <span className="text-tertiary">"Authorization: Bearer YOUR_API_TOKEN"</span> \{"\n"}
                    {"  "}-H <span className="text-tertiary">"Content-Type: application/json"</span>
                  </pre>
                </div>
              </div>
            </div>
          </motion.section>

          {/* API Reference */}
          <motion.section custom={3} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={section} className="space-y-8" id="api-reference">
            <div className="space-y-2">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-on-surface">API Reference</h2>
              <p className="text-on-surface-variant">Common query parameters for the global entropy endpoint.</p>
            </div>
            <div className="overflow-hidden bg-surface-container rounded-lg border border-outline-variant/10">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[520px]">
                  <thead className="bg-surface-container-high">
                    <tr>
                      {["Parameter", "Type", "Description"].map((h) => (
                        <th key={h} className="px-6 py-4 font-label text-[11px] uppercase tracking-widest text-[#cc97ff]">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/10">
                    {[
                      ["seed", "string", "Optional string for deterministic results."],
                      ["min", "integer", "Floor value of the generated number."],
                      ["max", "integer", "Ceiling value of the generated number."],
                      ["count", "integer", "Number of values to return (default: 1)."],
                    ].map(([param, type, desc]) => (
                      <tr key={param} className="hover:bg-surface-container-high/50 transition-colors">
                        <td className="px-6 py-4 font-label text-sm text-secondary">{param}</td>
                        <td className="px-6 py-4 text-xs font-medium text-[#adaaaa]">{type}</td>
                        <td className="px-6 py-4 text-sm text-on-surface-variant">{desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.section>

          {/* Next Steps */}
          <motion.section custom={4} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={section} className="space-y-8 pb-24" id="next-steps">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-on-surface">Next Steps</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              <div className="group p-8 bg-surface-container-low border border-outline-variant/10 rounded-lg hover:bg-surface-container-high hover:-translate-y-1 transition-all duration-300">
                <span className="material-symbols-outlined text-primary text-3xl mb-4 block">terminal</span>
                <h3 className="text-xl font-bold text-on-surface mb-2">Explore SDKs</h3>
                <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">Deep dive into our language-specific libraries for Go, Node.js, and Python.</p>
                <a className="inline-flex items-center gap-2 text-primary font-label text-xs uppercase tracking-widest font-bold group-hover:gap-4 transition-all" href="#">
                  View Repositories <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
              </div>
              <div className="group p-8 bg-surface-container-low border border-outline-variant/10 rounded-lg hover:bg-surface-container-high hover:-translate-y-1 transition-all duration-300">
                <span className="material-symbols-outlined text-secondary text-3xl mb-4 block">groups</span>
                <h3 className="text-xl font-bold text-on-surface mb-2">Join Community</h3>
                <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">Collaborate with other developers. Share recipes, get help, and stay updated.</p>
                <Link className="inline-flex items-center gap-2 text-secondary font-label text-xs uppercase tracking-widest font-bold group-hover:gap-4 transition-all" to="/community">
                  Community Page <span className="material-symbols-outlined text-sm">open_in_new</span>
                </Link>
              </div>
            </div>
          </motion.section>

        </div>
      </main>
    </DocsLayout>
  )
}
