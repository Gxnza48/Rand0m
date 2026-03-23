import { useState } from "react"
import { motion } from "framer-motion"
import { Coins } from "lucide-react"

import { Button } from "@/components/ui/button"

export function CoinFlipApp() {
  const [result, setResult] = useState<"Heads" | "Tails" | null>(null)
  const [isFlipping, setIsFlipping] = useState(false)
  const [rotation, setRotation] = useState(0)

  const flip = () => {
    if (isFlipping) return
    setIsFlipping(true)
    
    // Add multiple spins (1800deg = 5 full rotations)
    const newRotation = rotation + 1800 + (Math.random() > 0.5 ? 180 : 0)
    setRotation(newRotation)

    setTimeout(() => {
      // If total rotation is a multiple of 360, it's heads.
      const isHeads = newRotation % 360 === 0
      setResult(isHeads ? "Heads" : "Tails")
      setIsFlipping(false)
    }, 1500)
  }

  return (
    <div className="container py-8 max-w-3xl mx-auto space-y-12 animate-in fade-in duration-500 flex flex-col items-center">
      <div className="flex flex-col items-center gap-4 mb-8 text-center">
        <div className="p-4 bg-primary/10 rounded-full inline-flex mb-2">
          <Coins className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl font-black tracking-tight">Coin Flip</h1>
        <p className="text-muted-foreground text-lg">Leave it to fate. Heads or Tails.</p>
      </div>

      <div className="relative w-64 h-64 perspective-[1000px]">
        <motion.div
          animate={{ rotateY: rotation }}
          transition={{ duration: 1.5, type: "spring", stiffness: 50, damping: 12 }}
          className="w-full h-full relative"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Heads side */}
          <div 
            className="absolute inset-0 w-full h-full rounded-full bg-gradient-to-br from-yellow-300 to-yellow-600 border-8 border-yellow-200 shadow-xl flex items-center justify-center backface-hidden"
            style={{ backfaceVisibility: "hidden" }}
          >
            <span className="text-4xl font-bold text-yellow-900">HEADS</span>
          </div>
          
          {/* Tails side */}
          <div 
            className="absolute inset-0 w-full h-full rounded-full bg-gradient-to-br from-slate-300 to-slate-500 border-8 border-slate-200 shadow-xl flex items-center justify-center backface-hidden"
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
          >
            <span className="text-4xl font-bold text-slate-800">TAILS</span>
          </div>
        </motion.div>
      </div>

      <div className="space-y-6 text-center w-full">
        <div className="h-12 flex items-center justify-center">
          {result && !isFlipping && (
            <motion.p 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent uppercase tracking-widest"
            >
              It's {result}!
            </motion.p>
          )}
        </div>
        
        <Button 
          onClick={flip} 
          disabled={isFlipping} 
          size="lg" 
          className="w-full max-w-xs h-16 text-xl rounded-2xl shadow-lg shadow-primary/20 hover:scale-105 transition-all mx-auto"
        >
          {isFlipping ? "Flipping..." : "Flip Coin"}
        </Button>
      </div>
    </div>
  )
}
