import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Settings2, RotateCcw, Hash } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export function RngApp() {
  const [min, setMin] = useState(1)
  const [max, setMax] = useState(100)
  const [count, setCount] = useState(1)
  const [results, setResults] = useState<number[]>([])
  const [isAnimating, setIsAnimating] = useState(false)

  const generate = () => {
    if (min >= max) return
    setIsAnimating(true)
    
    // Simulate thinking/rolling
    setTimeout(() => {
      const newResults = Array.from({ length: count }).map(() => {
        return Math.floor(Math.random() * (max - min + 1)) + min
      })
      setResults(newResults)
      setIsAnimating(false)
    }, 600)
  }

  const reset = () => {
    setResults([])
    setMin(1)
    setMax(100)
    setCount(1)
  }

  return (
    <div className="container py-8 max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-primary/20 rounded-2xl">
          <Hash className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Number Generator</h1>
          <p className="text-muted-foreground">Pick a random number between a custom range.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-6 space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Settings2 className="w-4 h-4 text-muted-foreground" />
                <h3 className="font-semibold">Configuration</h3>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Minimum</label>
                <Input 
                  type="number" 
                  value={min} 
                  onChange={(e) => setMin(Number(e.target.value))}
                  className="bg-background/50"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Maximum</label>
                <Input 
                  type="number" 
                  value={max} 
                  onChange={(e) => setMax(Number(e.target.value))}
                  className="bg-background/50"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-muted-foreground">Quantity</label>
                <Input 
                  type="number" 
                  min={1}
                  max={100}
                  value={count} 
                  onChange={(e) => setCount(Number(e.target.value))}
                  className="bg-background/50"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-4 border-t border-border/50">
              <Button onClick={generate} size="lg" disabled={isAnimating} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                Generate
              </Button>
              <Button onClick={reset} variant="ghost" className="w-full text-muted-foreground">
                <RotateCcw className="w-4 h-4 mr-2" /> Reset
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 bg-gradient-to-br from-card/80 to-muted/20 border-border/50 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden">
          <CardContent className="p-8 w-full h-full flex items-center justify-center">
            {results.length === 0 ? (
              <p className="text-muted-foreground text-lg text-center">
                Click generate to get your random numbers
              </p>
            ) : (
              <div className="flex flex-wrap gap-4 justify-center items-center w-full max-h-full overflow-y-auto custom-scrollbar p-4">
                <AnimatePresence>
                  {results.map((num, i) => (
                    <motion.div
                      key={`${i}-${num}`}
                      initial={{ opacity: 0, scale: 0.5, y: 20 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ 
                        type: "spring",
                        stiffness: 300,
                        damping: 20,
                        delay: i * 0.05 
                      }}
                      className="bg-background border border-primary/20 shadow-lg shadow-primary/5 rounded-2xl flex items-center justify-center p-6 min-w-[100px]"
                    >
                      <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary to-accent">
                        {num}
                      </span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
            
            {/* Ambient Background Glow */}
            {results.length > 0 && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-primary/5 blur-3xl rounded-full -z-10"
              />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
