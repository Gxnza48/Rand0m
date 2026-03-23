import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Gamepad2, Hand, Grab, Scissors, RefreshCw } from "lucide-react"

import { Button } from "@/components/ui/button"

type Move = "Rock" | "Paper" | "Scissors"
const MOVES: Move[] = ["Rock", "Paper", "Scissors"]

const MoveIcon = ({ move, className }: { move: Move; className?: string }) => {
  if (move === "Rock") return <Grab className={className} />
  if (move === "Paper") return <Hand className={className} />
  return <Scissors className={className} />
}

export function RockPaperScissorsApp() {
  const [playerMove, setPlayerMove] = useState<Move | null>(null)
  const [cpuMove, setCpuMove] = useState<Move | null>(null)
  const [result, setResult] = useState<"Win" | "Lose" | "Draw" | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const play = (move: Move) => {
    if (isPlaying) return
    setIsPlaying(true)
    setPlayerMove(move)
    setCpuMove(null)
    setResult(null)

    setTimeout(() => {
      const randomMove = MOVES[Math.floor(Math.random() * MOVES.length)]
      setCpuMove(randomMove)

      if (move === randomMove) setResult("Draw")
      else if (
        (move === "Rock" && randomMove === "Scissors") ||
        (move === "Paper" && randomMove === "Rock") ||
        (move === "Scissors" && randomMove === "Paper")
      ) {
        setResult("Win")
      } else {
        setResult("Lose")
      }
      setIsPlaying(false)
    }, 1000)
  }

  const reset = () => {
    setPlayerMove(null)
    setCpuMove(null)
    setResult(null)
  }

  return (
    <div className="container py-8 max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500">
      <div className="flex flex-col items-center gap-4 text-center mb-12">
        <div className="p-4 bg-primary/10 rounded-full inline-flex mb-2">
          <Gamepad2 className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl font-black tracking-tight">Rock Paper Scissors</h1>
        <p className="text-muted-foreground text-lg">Defeat pure randomness.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-center min-h-[300px]">
        {/* Player */}
        <div className="flex flex-col items-center gap-6">
          <h3 className="text-xl font-bold text-muted-foreground">You</h3>
          <div className="w-48 h-48 bg-card/50 border border-border/50 rounded-3xl flex items-center justify-center shadow-lg relative">
            <AnimatePresence mode="wait">
              {playerMove ? (
                <motion.div
                  key={playerMove}
                  initial={{ scale: 0.5, opacity: 0, rotate: -45 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  className="text-primary"
                >
                  <MoveIcon move={playerMove} className="w-24 h-24" />
                </motion.div>
              ) : (
                <span className="text-muted-foreground relative">Make a move</span>
              )}
            </AnimatePresence>
          </div>

          <div className="flex gap-2">
            {MOVES.map((move) => (
              <Button
                key={move}
                variant={playerMove === move ? "default" : "outline"}
                size="icon"
                className="w-14 h-14 rounded-full"
                onClick={() => play(move)}
                disabled={isPlaying}
              >
                <MoveIcon move={move} className="w-6 h-6" />
              </Button>
            ))}
          </div>
        </div>

        {/* VS / Result */}
        <div className="flex flex-col items-center justify-center gap-4 h-full">
          <span className="text-4xl font-black text-muted-foreground/30 italic">VS</span>
          <div className="h-16 flex items-center justify-center">
            {result && !isPlaying && (
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={`text-4xl font-black uppercase tracking-widest px-6 py-2 rounded-xl ${
                  result === "Win" ? "text-green-500 bg-green-500/10" :
                  result === "Lose" ? "text-destructive bg-destructive/10" :
                  "text-muted-foreground bg-muted/20"
                }`}
              >
                {result}
              </motion.div>
            )}
          </div>
          {result && !isPlaying && (
            <Button variant="ghost" onClick={reset} className="text-muted-foreground hover:text-foreground">
              <RefreshCw className="w-4 h-4 mr-2" /> Play Again
            </Button>
          )}
        </div>

        {/* CPU */}
        <div className="flex flex-col items-center gap-6">
          <h3 className="text-xl font-bold text-muted-foreground">Randomness</h3>
          <div className="w-48 h-48 bg-card/50 border border-border/50 rounded-3xl flex items-center justify-center shadow-lg relative overflow-hidden">
            <AnimatePresence mode="wait">
              {isPlaying ? (
                <motion.div
                  key="shuffling"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-primary/50 flex items-center justify-center absolute inset-0 bg-primary/5"
                >
                  <RefreshCw className="w-12 h-12 animate-spin duration-500" />
                </motion.div>
              ) : cpuMove ? (
                <motion.div
                  key={cpuMove}
                  initial={{ scale: 0.5, opacity: 0, rotate: 45 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  className="text-accent"
                >
                  <MoveIcon move={cpuMove} className="w-24 h-24" />
                </motion.div>
              ) : (
                <span className="text-muted-foreground relative">Waiting...</span>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}
