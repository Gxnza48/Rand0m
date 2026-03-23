import { useState } from "react"
import { motion } from "framer-motion"
import { Dices, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const COLORS = [
  "#ef4444", "#f97316", "#f59e0b", "#84cc16", "#22c55e",
  "#14b8a6", "#06b6d4", "#3b82f6", "#6366f1", "#a855f7", "#ec4899"
]

export function WheelSpinnerApp() {
  const [entriesText, setEntriesText] = useState("Pizza\nBurgers\nSushi\nTacos\nSalad")
  const [winner, setWinner] = useState<string | null>(null)
  const [isSpinning, setIsSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)
  
  const entries = entriesText.split("\n").filter(e => e.trim() !== "")
  
  const spin = () => {
    if (isSpinning || entries.length === 0) return
    setIsSpinning(true)
    setWinner(null)

    // Spin at least 5 times (1800deg) + random angle
    const extraSpins = 5 * 360
    const randomAngle = Math.floor(Math.random() * 360)
    const newRotation = rotation + extraSpins + randomAngle
    setRotation(newRotation)

    setTimeout(() => {
      // Calculate winner
      // SVG angles. 0 is pointing right (3 o'clock). Arrow is pointing right usually?
      // Let's assume arrow is at 12 o'clock, which is -90deg or 270deg.
      // Easiest is to calculate which slice falls under 0 degrees if arrow is right.
      const sliceAngle = 360 / entries.length
      // The wheel rotates clockwise. The arrow is fixed on top (270deg standard circle coords)
      const adjustedAngle = (360 - (newRotation % 360)) % 360
      const arrowOffset = 90 // top
      const finalAngle = (adjustedAngle + arrowOffset) % 360
      
      const winningIndex = Math.floor(finalAngle / sliceAngle)
      setWinner(entries[winningIndex])
      setIsSpinning(false)
    }, 4000)
  }

  // Draw wheel paths
  const renderWheel = () => {
    if (entries.length === 0) return null
    if (entries.length === 1) {
      return <circle cx="50" cy="50" r="50" fill={COLORS[0]} />
    }

    const sliceAngle = 360 / entries.length
    let currentAngle = 0

    return entries.map((entry, index) => {
      const color = COLORS[index % COLORS.length]
      
      const startX = 50 + 50 * Math.cos((Math.PI * currentAngle) / 180)
      const startY = 50 + 50 * Math.sin((Math.PI * currentAngle) / 180)
      const endAngle = currentAngle + sliceAngle
      const endX = 50 + 50 * Math.cos((Math.PI * endAngle) / 180)
      const endY = 50 + 50 * Math.sin((Math.PI * endAngle) / 180)
      const largeArc = sliceAngle > 180 ? 1 : 0

      const pathData = [
        "M", 50, 50,
        "L", startX, startY,
        "A", 50, 50, 0, largeArc, 1, endX, endY,
        "Z"
      ].join(" ")
      
      // Calculate text position in the middle of the slice
      const textAngle = currentAngle + sliceAngle / 2
      const textX = 50 + 30 * Math.cos((Math.PI * textAngle) / 180)
      const textY = 50 + 30 * Math.sin((Math.PI * textAngle) / 180)

      const sliceSegment = (
        <g key={index}>
          <path d={pathData} fill={color} stroke="#0B0C10" strokeWidth="0.5" />
          <text 
            x={textX} 
            y={textY} 
            fill="white" 
            fontSize={entries.length > 20 ? "2" : "3.5"} 
            fontWeight="bold" 
            textAnchor="middle" 
            transform={`rotate(${textAngle + 90}, ${textX}, ${textY})`}
            className="drop-shadow-sm pointer-events-none"
          >
            {entry.length > 12 ? entry.substring(0, 10) + "..." : entry}
          </text>
        </g>
      )
      currentAngle = endAngle
      return sliceSegment
    })
  }

  return (
    <div className="container py-8 max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col items-center gap-4 text-center mb-8">
        <div className="p-4 bg-primary/10 rounded-full inline-flex mb-2">
          <Dices className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl font-black tracking-tight">Prize Wheel</h1>
        <p className="text-muted-foreground text-lg">Spin a colorful wheel to pick a random option.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 border border-border/50 bg-card/30 backdrop-blur-md">
          <CardContent className="p-6 flex flex-col h-full gap-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-muted-foreground">Options ({entries.length})</label>
              <Button variant="ghost" size="sm" onClick={() => setEntriesText("")} className="text-muted-foreground hover:text-destructive h-8 px-2">
                <Trash2 className="w-4 h-4 mr-2" /> Clear
              </Button>
            </div>
            <textarea
              className="flex-1 w-full min-h-[400px] rounded-xl bg-background border border-input p-4 font-mono text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground custom-scrollbar"
              placeholder="Paste options here, one per line..."
              value={entriesText}
              onChange={(e) => setEntriesText(e.target.value)}
            />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2 border border-border/50 bg-gradient-to-br from-card/80 to-muted/20 flex flex-col overflow-hidden relative min-h-[500px]">
          <CardContent className="p-8 flex-1 flex flex-col items-center justify-center relative">
            
            {/* The Arrow (pointing to top center) */}
            <div className="absolute top-[10%] left-1/2 -translate-x-1/2 -ml-[2px] z-20 drop-shadow-lg">
              <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[30px] border-t-background" />
              <div className="w-0 h-0 border-l-[11px] border-l-transparent border-r-[11px] border-r-transparent border-t-[22px] border-t-primary absolute -top-[4px] left-[4px]" />
            </div>

            {/* The Wheel */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[450px] md:h-[450px] mt-8 rounded-full shadow-2xl shadow-primary/10 bg-muted/20 border-[8px] border-background">
              <motion.div
                animate={{ rotate: rotation }}
                transition={{ duration: 4, type: "tween", ease: [0.1, 0.8, 0.1, 1] }}
                className="w-full h-full rounded-full overflow-hidden"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  {renderWheel()}
                </svg>
              </motion.div>
              {/* Inner Center Dot */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 bg-background rounded-full border-[3px] border-primary z-10 shadow-inner flex items-center justify-center">
                <div className="w-3 h-3 md:w-4 md:h-4 bg-primary/50 border border-primary rounded-full"></div>
              </div>
            </div>

            <div className="mt-10 mb-4 h-16 w-full flex items-center justify-center">
              {winner && !isSpinning && (
                <motion.div 
                  initial={{ scale: 0.5, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  className="bg-primary text-primary-foreground px-8 py-3 rounded-full text-2xl font-black shadow-lg shadow-primary/40 border border-primary-foreground/20 text-center mx-auto"
                >
                  {winner}
                </motion.div>
              )}
            </div>

            <Button 
              onClick={spin}
              disabled={isSpinning || entries.length === 0}
              size="lg"
              className="w-full max-w-xs h-16 text-xl rounded-full shadow-lg shadow-primary/20 hover:scale-105 transition-all text-primary-foreground absolute bottom-8 z-20"
            >
              SPIN THE WHEEL
            </Button>

          </CardContent>
        </Card>
      </div>
    </div>
  )
}
