import { useEffect } from "react"
import { ReactNode } from "react"
import Lenis from "lenis"
import { motion } from "framer-motion"
import { DocsNavbar } from "./DocsNavbar"
import { DocsFooter } from "./DocsFooter"

interface DocsLayoutProps {
  children: ReactNode
  /** optional mobile bottom nav tab key: 'docs' | 'api' | 'sdks' | 'account' */
  activeTab?: string
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const } },
}

export function DocsLayout({ children, activeTab = "docs" }: DocsLayoutProps) {
  useEffect(() => {
    const lenis = new Lenis()
    const raf = (time: number) => { lenis.raf(time); requestAnimationFrame(raf) }
    requestAnimationFrame(raf)
    return () => lenis.destroy()
  }, [])

  const tabs = [
    { key: "docs", icon: "rocket_launch", label: "Docs" },
    { key: "api", icon: "code", label: "API" },
    { key: "sdks", icon: "terminal", label: "SDKs" },
    { key: "account", icon: "person", label: "Account" },
  ]

  return (
    <div className="font-body selection:bg-primary/30 min-h-screen bg-surface flex flex-col">
      <DocsNavbar />

      {/* Page content enters from below */}
      <motion.div
        key={activeTab}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="flex-1 flex flex-col"
      >
        {children}
      </motion.div>

      <DocsFooter />

      {/* Bottom Navigation (Mobile Only) */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-[#131313]/90 backdrop-blur-lg border-t border-outline-variant/10 grid grid-cols-4 py-3 z-50">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`flex flex-col items-center gap-1 ${activeTab === tab.key ? 'text-[#cc97ff]' : 'text-[#adaaaa]'}`}
          >
            <span className="material-symbols-outlined">{tab.icon}</span>
            <span className="text-[10px] font-label">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export { fadeUp }
