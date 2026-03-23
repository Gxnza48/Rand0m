import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function DecisionMakerApp() {
  const [optionsText, setOptionsText] = useState("Stay in and code\nGo outside\nRead a book\nWatch a movie")
  const [decision, setDecision] = useState<string | null>(null)
  const [isDeciding, setIsDeciding] = useState(false)
  const options = optionsText.split("\n").filter(n => n.trim() !== "")

  const decide = () => {
    if (options.length === 0) return
    setIsDeciding(true)
    setDecision(null)
    setTimeout(() => {
      setDecision(options[Math.floor(Math.random() * options.length)])
      setIsDeciding(false)
    }, 1500)
  }

  return (
    <div className="container py-8 max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500">
      <div className="flex flex-col items-center gap-4 text-center mb-8 mt-12 bg-surface-container-low rounded-3xl p-10 border border-outline-variant/10 shadow-2xl relative overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-tertiary/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="w-20 h-20 rounded-3xl bg-tertiary/20 flex items-center justify-center text-tertiary mb-2 shadow-xl shadow-tertiary/20 relative z-10">
          <span className="material-symbols-outlined text-5xl">psychology_alt</span>
        </div>
        <h1 className="text-5xl font-black font-headline tracking-tighter relative z-10">Decision Maker</h1>
        <p className="text-on-surface-variant text-lg max-w-lg relative z-10">Overcome analysis paralysis. Let the AI (Actual Ignorance) choose your path.</p>
        
        <div className="w-full max-w-xl mx-auto mt-8 relative z-10">
          <textarea
            className="w-full h-[150px] bg-surface rounded-2xl border border-outline-variant/20 p-6 font-body text-base leading-relaxed resize-none focus:outline-none focus:border-tertiary/50 text-white custom-scrollbar shadow-inner"
            placeholder="What are your options?"
            value={optionsText}
            onChange={(e) => setOptionsText(e.target.value)}
          />
        </div>
        
        <div className="w-full max-w-xl flex gap-4 mt-4 relative z-10">
          <button 
            onClick={decide} 
            disabled={isDeciding || options.length === 0}
            className="flex-1 bg-gradient-to-r from-tertiary to-error py-5 rounded-xl font-bold text-black text-lg transition-transform hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            {isDeciding ? "Thinking deeply..." : "Make my choice"}
          </button>
        </div>

        <div className="w-full mt-12 min-h-[120px] flex items-center justify-center relative z-10 border-t border-outline-variant/10 pt-10">
          <AnimatePresence mode="wait">
            {decision ? (
              <motion.div 
                key={decision}
                initial={{ scale: 0.8, opacity: 0, y: 20 }} 
                animate={{ scale: 1, opacity: 1, y: 0 }} 
                className="text-center"
              >
                <div className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-2">The verdict is</div>
                <h2 className="text-4xl md:text-5xl font-black font-headline text-white drop-shadow-[0_0_20px_rgba(255,149,160,0.5)]">
                  {decision}
                </h2>
              </motion.div>
            ) : (
              <div className="text-on-surface-variant font-medium">Results will appear here</div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
