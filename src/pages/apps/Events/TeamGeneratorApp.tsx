import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import { UsersRound, Trash2, Shuffle, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SlideUp } from "@/components/animations"

export function TeamGeneratorApp() {
  const [namesText, setNamesText] = useState("Alice\nBob\nCharlie\nDiana\nEve\nFrank\nGrace\nHank")
  const [teamCount, setTeamCount] = useState(2)
  const [teams, setTeams] = useState<string[][]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const players = namesText.split("\n").filter(n => n.trim() !== "")

  const generate = () => {
    if (players.length === 0 || teamCount < 2) return
    setIsGenerating(true)
    setTeams([])

    setTimeout(() => {
      // Fisher-Yates shuffle
      const shuffled = [...players]
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
      }

      // Distribute
      const newTeams: string[][] = Array.from({ length: teamCount }, () => [])
      shuffled.forEach((player, index) => {
        newTeams[index % teamCount].push(player)
      })

      setTeams(newTeams)
      setIsGenerating(false)
    }, 600)
  }

  return (
    <div className="container py-8 max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 bg-secondary/80 rounded-2xl">
          <UsersRound className="w-8 h-8 text-secondary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Team Generator</h1>
          <p className="text-muted-foreground">Split lists into perfectly balanced random teams.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <Card className="lg:col-span-5 bg-card/30 backdrop-blur-md border border-border/50">
          <CardContent className="p-6 flex flex-col h-full gap-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-muted-foreground">Number of Teams</label>
                <div className="flex items-center gap-4">
                  <Button size="icon" variant="outline" className="w-8 h-8 rounded-full" onClick={() => setTeamCount(Math.max(2, teamCount - 1))}>-</Button>
                  <span className="text-xl font-bold w-4 text-center">{teamCount}</span>
                  <Button size="icon" variant="outline" className="w-8 h-8 rounded-full" onClick={() => setTeamCount(Math.min(20, teamCount + 1))}>+</Button>
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <label className="text-sm font-medium text-muted-foreground">Players ({players.length})</label>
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

              <Button 
                onClick={generate} 
                disabled={isGenerating || players.length === 0}
                size="lg" 
                className="w-full h-14 text-lg rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all bg-primary text-primary-foreground font-semibold"
              >
                {isGenerating ? <Shuffle className="w-5 h-5 mr-3 animate-spin" /> : <Shuffle className="w-5 h-5 mr-3" />}
                Generate Teams
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-7 bg-transparent min-h-[400px]">
          {teams.length === 0 && !isGenerating ? (
            <div className="w-full h-full border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-muted-foreground p-8 text-center bg-card/10">
              <ArrowRight className="w-12 h-12 mb-4 opacity-50" />
              <p className="text-xl">Configure teams and click generate.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AnimatePresence>
                {teams.map((team, index) => (
                  <SlideUp key={index} delay={index * 0.1}>
                    <Card className="border-border/50 bg-card overflow-hidden shadow-md shadow-black/5">
                      <div className="bg-primary/10 border-b border-border/50 px-4 py-3 flex items-center justify-between">
                        <h3 className="font-bold text-lg">Team {index + 1}</h3>
                        <span className="text-sm text-primary font-medium bg-primary/20 px-2 py-0.5 rounded-full">
                          {team.length} {team.length === 1 ? 'member' : 'members'}
                        </span>
                      </div>
                      <CardContent className="p-0">
                        <ul className="divide-y divide-border/50 max-h-[250px] overflow-y-auto custom-scrollbar">
                          {team.map((player, pIndex) => (
                            <li key={pIndex} className="px-4 py-3 text-sm flex items-center gap-3">
                              <span className="text-xs text-muted-foreground font-mono w-4">{pIndex + 1}.</span>
                              <span className="font-medium truncate">{player}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </SlideUp>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
