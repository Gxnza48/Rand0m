import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Users, Trash2, Shuffle } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
// import { SlideUp } from "@/components/animations"

export function NamePickerApp() {
  const [namesText, setNamesText] = useState("Alice\nBob\nCharlie\nDiana\nEve")
  const [winner, setWinner] = useState<string | null>(null)
  const [isPicking, setIsPicking] = useState(false)
  const [removeWinner, setRemoveWinner] = useState(false)
  
  const namesList = namesText.split("\n").filter(n => n.trim() !== "")

  const pickWinner = () => {
    if (namesList.length === 0) return
    setIsPicking(true)
    setWinner(null)

    let duration = 0
    const maxDuration = 2000
    const intervalTime = 100

    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * namesList.length)
      setWinner(namesList[randomIndex])
      duration += intervalTime

      if (duration >= maxDuration) {
        clearInterval(interval)
        setIsPicking(false)
        
        if (removeWinner) {
          setTimeout(() => {
            const newList = namesList.filter((_, i) => i !== randomIndex)
            setNamesText(newList.join("\n"))
          }, 1500)
        }
      }
    }, intervalTime)
  }

  return (
    <div className="container py-8 max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 bg-secondary/80 rounded-2xl">
          <Users className="w-8 h-8 text-secondary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Name Picker</h1>
          <p className="text-muted-foreground">Randomly pick a winner from a list.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-card/30 backdrop-blur-md border border-border/50">
          <CardContent className="p-6 flex flex-col h-full gap-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-muted-foreground">Entrants ({namesList.length})</label>
              <Button variant="ghost" size="sm" onClick={() => setNamesText("")} className="h-8 px-2 text-muted-foreground hover:text-destructive">
                <Trash2 className="w-4 h-4 mr-2" /> Clear
              </Button>
            </div>
            
            <textarea
              className="flex-1 w-full min-h-[300px] rounded-xl bg-background border border-input p-4 font-mono text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground custom-scrollbar"
              placeholder="Paste names here, one per line..."
              value={namesText}
              onChange={(e) => setNamesText(e.target.value)}
            />
            
            <label className="flex items-center gap-3 cursor-pointer text-sm font-medium text-muted-foreground select-none mt-2">
              <input 
                type="checkbox" 
                checked={removeWinner} 
                onChange={(e) => setRemoveWinner(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary accent-primary"
              />
              Remove winner after picking
            </label>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card/80 to-muted/20 border border-border/50 min-h-[400px] relative overflow-hidden flex flex-col">
          <CardContent className="p-8 w-full flex-1 flex flex-col items-center justify-center relative z-10 gap-8">
            
            <div className="flex-1 flex items-center justify-center w-full">
              {winner ? (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={winner}
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={{ 
                      opacity: 1, 
                      scale: isPicking ? 1 : 1.2, 
                      y: 0,
                      color: isPicking ? "hsl(var(--muted-foreground))" : "hsl(var(--primary))"
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className={`text-4xl sm:text-5xl font-black text-center break-words max-w-full px-4 ${!isPicking && "drop-shadow-[0_0_15px_rgba(102,252,241,0.5)]"}`}
                  >
                    {winner}
                  </motion.div>
                </AnimatePresence>
              ) : (
                <p className="text-muted-foreground text-center text-lg">
                  Add names and click pick!
                </p>
              )}
            </div>

            <Button 
              onClick={pickWinner} 
              disabled={isPicking || namesList.length === 0}
              size="lg" 
              className="w-full max-w-xs h-16 text-xl rounded-2xl shadow-lg shadow-primary/20 hover:scale-105 transition-all group overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-300 pointer-events-none" />
              {isPicking ? <Shuffle className="w-5 h-5 mr-3 animate-spin" /> : <Shuffle className="w-5 h-5 mr-3" />}
              {isPicking ? "Shuffling..." : "Pick Winner"}
            </Button>
          </CardContent>
          
          {/* Ambient Glow */}
          {!isPicking && winner && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-primary/10 blur-[100px] rounded-full -z-0"
            />
          )}
        </Card>
      </div>
    </div>
  )
}
