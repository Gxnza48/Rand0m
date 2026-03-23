import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Dice5, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"

const diceDots = {
  1: ["center"],
  2: ["top-right", "bottom-left"],
  3: ["top-right", "center", "bottom-left"],
  4: ["top-left", "top-right", "bottom-left", "bottom-right"],
  5: ["top-left", "top-right", "center", "bottom-left", "bottom-right"],
  6: ["top-left", "top-right", "mid-left", "mid-right", "bottom-left", "bottom-right"],
}

export function DiceRollerApp() {
  const [diceCount, setDiceCount] = useState(2)
  const [results, setResults] = useState<number[]>([1, 1])
  const [isRolling, setIsRolling] = useState(false)

  const roll = () => {
    if (isRolling) return
    setIsRolling(true)
    
    let rolls = 0
    const maxRolls = 15
    const interval = setInterval(() => {
      setResults(Array.from({ length: diceCount }).map(() => Math.floor(Math.random() * 6) + 1))
      rolls++
      if (rolls >= maxRolls) {
        clearInterval(interval)
        setIsRolling(false)
      }
    }, 50)
  }

  const renderDot = (position: string) => {
    const posClasses: Record<string, string> = {
      "center": "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
      "top-left": "top-3 left-3",
      "top-right": "top-3 right-3",
      "bottom-left": "bottom-3 left-3",
      "bottom-right": "bottom-3 right-3",
      "mid-left": "top-1/2 left-3 -translate-y-1/2",
      "mid-right": "top-1/2 right-3 -translate-y-1/2",
    }
    return (
      <div key={position} className={`absolute w-1/5 h-1/5 bg-primary-foreground rounded-full ${posClasses[position]}`} />
    )
  }

  return (
    <div className="container py-8 max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500 flex flex-col items-center">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="p-4 bg-primary/10 rounded-full inline-flex mb-2">
          <Dice5 className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl font-black tracking-tight">Dice Roller</h1>
        <p className="text-muted-foreground text-lg">Roll standard d6 dice instantly.</p>
      </div>

      <div className="flex flex-wrap gap-6 justify-center items-center min-h-[160px]">
        <AnimatePresence>
          {results.map((val, i) => (
            <motion.div
              key={`${i}-${isRolling ? Math.random() : val}`}
              initial={isRolling ? false : { rotate: -180, scale: 0.5, opacity: 0 }}
              animate={isRolling ? { 
                rotate: [0, 90, 180, 270, 360],
                x: [0, Math.random() * 20 - 10, 0],
                y: [0, -30, 0]
              } : { rotate: 0, scale: 1, opacity: 1 }}
              transition={
                isRolling 
                  ? { duration: 0.2, repeat: Infinity, ease: "linear" }
                  : { type: "spring", stiffness: 200, damping: 20 }
              }
              className="w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-3xl shadow-xl shadow-primary/20 relative"
            >
              <div className="absolute inset-1 border-2 border-primary-foreground/20 rounded-2xl" />
              {diceDots[val as keyof typeof diceDots].map(renderDot)}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="space-y-6 w-full max-w-sm">
        <div className="flex items-center justify-between gap-4 bg-card/50 px-6 py-4 rounded-2xl border border-border/50">
          <span className="font-semibold text-muted-foreground">Dice Count:</span>
          <div className="flex items-center gap-4">
            <Button size="icon" variant="outline" className="w-8 h-8 rounded-full" onClick={() => setDiceCount(Math.max(1, diceCount - 1))}>-</Button>
            <span className="text-xl font-bold w-4 text-center">{diceCount}</span>
            <Button size="icon" variant="outline" className="w-8 h-8 rounded-full" onClick={() => setDiceCount(Math.min(6, diceCount + 1))}>+</Button>
          </div>
        </div>
        
        <div className="flex gap-4">
          <Button 
            onClick={roll} 
            disabled={isRolling} 
            size="lg" 
            className="flex-1 h-14 text-xl rounded-2xl shadow-lg shadow-primary/20"
          >
            {isRolling ? "Rolling..." : "Roll Dice"}
          </Button>
          <Button 
            onClick={() => setResults(Array.from({ length: diceCount }).map(() => 1))} 
            variant="outline" 
            size="icon" 
            className="h-14 w-14 rounded-2xl"
          >
            <RotateCcw className="w-6 h-6" />
          </Button>
        </div>
        
        {!isRolling && (
          <p className="text-center text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            Total: {results.reduce((a,b)=>a+b, 0)}
          </p>
        )}
      </div>
    </div>
  )
}
