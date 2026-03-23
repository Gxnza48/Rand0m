import { useState } from "react"
import { motion } from "framer-motion"
import { Trophy, Shuffle, Download, Share2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function TournamentApp() {
  const [participantsText, setParticipantsText] = useState("Player 1\nPlayer 2\nPlayer 3\nPlayer 4\nPlayer 5\nPlayer 6\nPlayer 7\nPlayer 8")
  const [bracket, setBracket] = useState<string[][][]>([])
  
  const participants = participantsText.split("\n").filter(n => n.trim() !== "")

  const generateBracket = () => {
    // Basic power of 2 padding
    let count = participants.length
    if (count < 2) return
    let power = 1;
    while(power < count) power *= 2;
    
    // Shuffle
    const shuffled = [...participants]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }

    // Pad with byes
    while(shuffled.length < power) {
      shuffled.push("BYE")
    }

    // Generate rounds
    const rounds: string[][][] = []
    
    // Round 1
    const round1: string[][] = []
    for (let i = 0; i < power; i += 2) {
      round1.push([shuffled[i], shuffled[i+1]])
    }
    rounds.push(round1)

    // Future rounds (empty)
    let matchesInRound = power / 2
    while (matchesInRound > 1) {
      matchesInRound /= 2
      const nextRound: string[][] = []
      for (let i = 0; i < matchesInRound; i++) {
        nextRound.push(["TBD", "TBD"])
      }
      rounds.push(nextRound)
    }

    setBracket(rounds)
  }

  // Bracket rendering logic
  return (
    <div className="container py-8 max-w-[1400px] mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary/20 rounded-2xl">
            <Trophy className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Tournament Bracket</h1>
            <p className="text-muted-foreground">Generate single elimination tournaments.</p>
          </div>
        </div>
        
        {bracket.length > 0 && (
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" /> Export
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" /> Share
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <Card className="lg:col-span-1 bg-card/30 backdrop-blur-md border border-border/50 h-fit">
          <CardContent className="p-6 flex flex-col gap-4">
            <label className="text-sm font-medium text-muted-foreground">Participants ({participants.length})</label>
            <textarea
              className="w-full h-[200px] lg:h-[400px] rounded-xl bg-background border border-input p-4 font-mono text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground custom-scrollbar"
              placeholder="Paste names here..."
              value={participantsText}
              onChange={(e) => setParticipantsText(e.target.value)}
            />
            <Button 
              onClick={generateBracket} 
              disabled={participants.length < 2}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg shadow-primary/20"
            >
              <Shuffle className="w-4 h-4 mr-2" /> Generate Bracket
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              Requires 2+ participants. Empty spots will receive a "BYE".
            </p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 bg-gradient-to-br from-card/50 to-muted/10 border border-border/50 overflow-x-auto min-h-[500px] custom-scrollbar">
          <CardContent className="p-8 min-w-max h-full">
            {bracket.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-4 py-20">
                <Trophy className="w-16 h-16 opacity-20" />
                <p className="text-lg">Add participants and generate to see the bracket.</p>
              </div>
            ) : (
              <div className="flex gap-12 h-full">
                {bracket.map((round, rIndex) => (
                  <div key={rIndex} className="flex flex-col justify-around gap-4 min-w-[200px] relative">
                    <h3 className="text-center font-bold text-muted-foreground mb-4 uppercase tracking-wider text-sm">
                      {rIndex === bracket.length - 1 ? "Finals" : 
                       rIndex === bracket.length - 2 ? "Semifinals" : 
                       `Round ${rIndex + 1}`}
                    </h3>
                    
                    {round.map((match, mIndex) => (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: (rIndex * 0.1) + (mIndex * 0.05) }}
                        key={mIndex} 
                        className="relative z-10"
                      >
                        <div className="bg-background border border-border/50 rounded-lg shadow-sm overflow-hidden flex flex-col">
                          <div className="px-3 py-2 border-b border-border/50 text-sm font-medium truncate opacity-90 hover:bg-muted/50 transition-colors cursor-pointer {match[0] === 'BYE' ? 'text-muted-foreground' : ''}">
                            {match[0]}
                          </div>
                          <div className="px-3 py-2 text-sm font-medium truncate opacity-90 hover:bg-muted/50 transition-colors cursor-pointer {match[1] === 'BYE' ? 'text-muted-foreground' : ''}">
                            {match[1]}
                          </div>
                        </div>
                        
                        {/* Connecting lines for bracket (visual only, simplified) */}
                        {rIndex < bracket.length - 1 && (
                          <div className="absolute top-1/2 -right-6 w-6 border-b-2 border-border/50" />
                        )}
                        {rIndex > 0 && (
                          <div className="absolute top-1/2 -left-6 w-6 border-b-2 border-border/50" />
                        )}
                      </motion.div>
                    ))}
                  </div>
                ))}
                
                {/* Winner Column */}
                <div className="flex flex-col justify-around gap-4 min-w-[200px] relative">
                  <h3 className="text-center font-bold text-primary mb-4 uppercase tracking-wider text-sm text-glow">
                    Winner
                  </h3>
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: bracket.length * 0.1 }}
                    className="relative z-10"
                  >
                    <div className="bg-primary/10 border border-primary/50 rounded-lg shadow-lg shadow-primary/20 overflow-hidden flex flex-col items-center justify-center h-[80px]">
                      <Trophy className="w-6 h-6 text-primary mb-1 opacity-50" />
                      <div className="px-3 py-1 text-base font-bold text-primary truncate">
                        TBD
                      </div>
                    </div>
                    <div className="absolute top-1/2 -left-6 w-6 border-b-2 border-primary/50" />
                  </motion.div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
