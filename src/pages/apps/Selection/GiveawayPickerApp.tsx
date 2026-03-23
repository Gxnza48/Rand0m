import { useState } from "react"
import { motion } from "framer-motion"

export function GiveawayPickerApp() {
  const [participantsText, setParticipantsText] = useState("Alpha\nBeta\nGamma\nDelta")
  const [winner, setWinner] = useState<string | null>(null)
  const [isPicking, setIsPicking] = useState(false)
  const participants = participantsText.split("\n").filter(n => n.trim() !== "")

  const pick = () => {
    if (participants.length === 0) return
    setIsPicking(true)
    setWinner(null)
    setTimeout(() => {
      setWinner(participants[Math.floor(Math.random() * participants.length)])
      setIsPicking(false)
    }, 2000)
  }

  return (
    <div className="container py-8 max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500">
      <div className="flex flex-col items-center gap-4 text-center mb-8 mt-12">
        <div className="w-20 h-20 rounded-3xl bg-primary/20 flex items-center justify-center text-primary mb-2 shadow-xl shadow-primary/20">
          <span className="material-symbols-outlined text-5xl">redeem</span>
        </div>
        <h1 className="text-5xl font-black font-headline tracking-tighter">Giveaway Picker</h1>
        <p className="text-on-surface-variant text-lg max-w-lg">Social-ready random winner selection. No bias, pure entropy.</p>
      </div>

      <div className="bg-surface-container rounded-3xl p-8 border border-outline-variant/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
          <span className="material-symbols-outlined text-[200px]">redeem</span>
        </div>
        
        <div className="relative z-10 grid md:grid-cols-2 gap-12">
          <div className="flex flex-col gap-4">
            <label className="font-label text-sm uppercase tracking-widest text-on-surface-variant">Participants ({participants.length})</label>
            <textarea
              className="w-full h-[300px] bg-surface rounded-2xl border border-outline-variant/20 p-6 font-mono text-sm leading-relaxed resize-none focus:outline-none focus:border-primary/50 text-white custom-scrollbar"
              placeholder="Paste names, emails, or IDs..."
              value={participantsText}
              onChange={(e) => setParticipantsText(e.target.value)}
            />
          </div>
          
          <div className="flex flex-col items-center justify-center text-center gap-8 bg-surface-container-low rounded-2xl border border-outline-variant/10 p-8 shadow-inner">
            {winner ? (
              <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center gap-4">
                <span className="font-label text-sm uppercase tracking-[0.2em] text-primary animate-pulse">Winner Selected</span>
                <h2 className="text-4xl sm:text-5xl font-black font-headline text-transparent bg-clip-text kinetic-gradient pb-2 drop-shadow-[0_0_15px_rgba(204,151,255,0.4)]">
                  {winner}
                </h2>
              </motion.div>
            ) : (
              <div className="flex flex-col items-center gap-4 opacity-50">
                <span className="material-symbols-outlined text-6xl">emoji_events</span>
                <p>Add participants to draw a winner</p>
              </div>
            )}
            
            <button 
              onClick={pick} 
              disabled={isPicking || participants.length === 0}
              className="kinetic-gradient w-full py-5 rounded-full font-bold text-black text-lg transition-transform hover:scale-105 active:scale-95 disabled:opacity-50 mt-auto"
            >
              {isPicking ? "Drawing..." : "Draw Winner!"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
