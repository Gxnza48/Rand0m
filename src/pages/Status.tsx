import { motion } from "framer-motion"
import { DocsLayout } from "../components/layout/DocsLayout"
import { useState, useEffect } from "react"

const section = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
}

function generateBars(uptime: number): boolean[] {
  const total = 42
  const downCount = Math.round((1 - uptime / 100) * total)
  const bars = Array(total).fill(true) as boolean[]
  const positions = new Set<number>()
  while (positions.size < downCount) positions.add(Math.floor(Math.random() * total))
  positions.forEach((i) => (bars[i] = false))
  return bars
}

const services = [
  { name: "Main API", uptime: 99.98 },
  { name: "WebSocket Server", uptime: 99.95 },
  { name: "Documentation", uptime: 100 },
  { name: "Authentication", uptime: 99.9 },
].map((s) => ({ ...s, bars: generateBars(s.uptime) }))

const incidents = [
  {
    date: "OCTOBER 24, 2023", severity: "yellow" as const,
    title: "Degraded WebSocket Performance",
    body: "We identified an issue causing increased latency in real-time updates for European regions. The root cause was a configuration mismatch in our edge nodes.",
    tag: "RESOLVED", tagColor: "text-green-400 border-green-400/30 bg-green-400/10", duration: "Duration: 42 minutes",
  },
  {
    date: "OCTOBER 12, 2023", severity: "green" as const,
    title: "Scheduled Database Maintenance",
    body: "Primary database shards were optimized for performance. No customer impact was observed during the 15-minute maintenance window.",
    tag: "COMPLETED", tagColor: "text-secondary border-secondary/30 bg-secondary/10", duration: "Duration: 15 minutes",
  },
  {
    date: "SEPTEMBER 23, 2023", severity: "red" as const,
    title: "Authentication API Outage",
    body: "Users were unable to sign in or refresh tokens due to a surge in traffic hitting a legacy endpoint. We implemented emergency rate limiting and scaled the auth-service pool by 300%.",
    tag: "RESOLVED", tagColor: "text-green-400 border-green-400/30 bg-green-400/10", duration: "Duration: 1 hour 12 minutes",
  },
]

const severityColor = { green: "bg-green-500", yellow: "bg-yellow-500", red: "bg-red-500" }

export function Status() {
  const [latency, setLatency] = useState(24)

  useEffect(() => {
    const interval = setInterval(() => setLatency(Math.floor(Math.random() * 10 + 20)), 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <DocsLayout activeTab="api">
      <main className="mt-16 flex-1 max-w-5xl mx-auto w-full px-6 py-12">

        {/* All Systems Banner */}
        <motion.div custom={0} variants={section} initial="hidden" animate="visible"
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 rounded-xl border border-green-500/20 bg-green-500/5 mb-8 gap-4">
          <div className="flex items-center gap-4">
            <span className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.6)] animate-pulse flex-shrink-0"></span>
            <div>
              <h1 className="font-headline text-2xl font-bold text-white">All Systems Operational</h1>
              <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mt-0.5">REFRESHED: JUST NOW</p>
            </div>
          </div>
          <div className="px-4 py-1.5 border border-green-500/30 rounded-full font-label text-[11px] uppercase tracking-widest text-green-400">VERIFIED 100%</div>
        </motion.div>

        {/* Stats */}
        <motion.div custom={1} variants={section} initial="hidden" animate="visible" className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/10">
            <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant mb-2">Avg. Latency</p>
            <p className="font-headline text-4xl font-black text-primary">{latency}<span className="text-lg text-on-surface-variant font-normal ml-1">ms</span></p>
            <p className="font-label text-[10px] text-green-400 mt-1">↓ 2ms</p>
          </div>
          <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/10">
            <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant mb-2">Global Uptime</p>
            <p className="font-headline text-4xl font-black text-secondary">99.99<span className="text-lg text-on-surface-variant font-normal ml-0.5">%</span></p>
            <p className="font-label text-[10px] text-on-surface-variant mt-1">Last 30d</p>
          </div>
          <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/10">
            <p className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant mb-2">Requests/sec</p>
            <p className="font-headline text-4xl font-black text-tertiary">42.8<span className="text-lg text-on-surface-variant font-normal ml-1">k</span></p>
            <p className="font-label text-[10px] text-on-surface-variant mt-1">↑ Live Peak</p>
          </div>
        </motion.div>

        {/* Active Services */}
        <motion.div custom={2} variants={section} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-headline text-xl font-bold">Active Services</h2>
            <span className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest">90 Day Historical View</span>
          </div>
          <div className="space-y-3">
            {services.map((service, i) => (
              <div key={i} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-surface-container rounded-xl border border-outline-variant/10 gap-4">
                <div className="min-w-[140px]">
                  <p className="font-bold text-sm text-white">{service.name}</p>
                  <p className="font-label text-[10px] text-green-400 mt-0.5">Operational</p>
                </div>
                <div className="flex gap-0.5 flex-1 max-w-sm">
                  {service.bars.map((up, j) => (
                    <div key={j} title={up ? "Operational" : "Incident"}
                      className={`h-7 flex-1 rounded-sm transition-colors ${up ? 'bg-green-500/70 hover:bg-green-400' : 'bg-red-500/60 hover:bg-red-400'}`}></div>
                  ))}
                </div>
                <span className="font-label text-sm font-bold text-on-surface-variant min-w-[50px] text-right">{service.uptime}%</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Incident History */}
        <motion.div custom={3} variants={section} initial="hidden" whileInView="visible" viewport={{ once: true }} className="pb-24">
          <h2 className="font-headline text-xl font-bold mb-6">Incident History</h2>
          <div className="space-y-6">
            {incidents.map((inc, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex flex-col items-center pt-1 flex-shrink-0">
                  <div className={`w-3 h-3 rounded-full flex-shrink-0 ${severityColor[inc.severity]} shadow-[0_0_8px_rgba(0,0,0,0.4)]`}></div>
                  {i < incidents.length - 1 && <div className="w-px flex-1 bg-outline-variant/20 mt-2"></div>}
                </div>
                <div className="flex-1 pb-6">
                  <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-widest mb-3">{inc.date}</p>
                  <div className="bg-surface-container rounded-xl p-6 border border-outline-variant/10 hover:border-outline-variant/30 transition-colors">
                    <h3 className="font-bold text-on-surface mb-2">{inc.title}</h3>
                    <p className="text-sm text-on-surface-variant mb-4 leading-relaxed">{inc.body}</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className={`px-3 py-1 rounded-full font-label text-[10px] uppercase tracking-widest border ${inc.tagColor}`}>{inc.tag}</span>
                      <span className="font-label text-[10px] text-on-surface-variant">{inc.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </main>
    </DocsLayout>
  )
}
