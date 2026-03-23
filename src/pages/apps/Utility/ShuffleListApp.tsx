import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ListOrdered, Shuffle, Trash2, Copy, Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export function ShuffleListApp() {
  const [itemsText, setItemsText] = useState("Apple\nBanana\nCherry\nDate\nElderberry")
  const [shuffled, setShuffled] = useState<string[]>([])
  const [isShuffling, setIsShuffling] = useState(false)
  const [copied, setCopied] = useState(false)

  const items = itemsText.split("\n").filter(n => n.trim() !== "")

  const shuffle = () => {
    if (items.length === 0) return
    setIsShuffling(true)
    
    setTimeout(() => {
      const arr = [...items]
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]]
      }
      setShuffled(arr)
      setIsShuffling(false)
    }, 400)
  }

  const copyToClipboard = () => {
    if (shuffled.length === 0) return
    navigator.clipboard.writeText(shuffled.join("\n"))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="container py-8 max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 bg-primary/20 rounded-2xl">
          <ListOrdered className="w-8 h-8 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">List Shuffler</h1>
          <p className="text-muted-foreground">Randomize the order of any list of items.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-card/30 backdrop-blur-md border border-border/50">
          <CardContent className="p-6 flex flex-col h-full gap-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-muted-foreground">Original List ({items.length})</label>
              <Button variant="ghost" size="sm" onClick={() => setItemsText("")} className="h-8 px-2 text-muted-foreground hover:text-destructive">
                <Trash2 className="w-4 h-4 mr-2" /> Clear
              </Button>
            </div>
            
            <textarea
              className="flex-1 w-full min-h-[400px] rounded-xl bg-background border border-input p-4 font-mono text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground custom-scrollbar"
              placeholder="Paste items here, one per line..."
              value={itemsText}
              onChange={(e) => setItemsText(e.target.value)}
            />

            <Button 
              onClick={shuffle} 
              disabled={isShuffling || items.length < 2}
              size="lg" 
              className="w-full h-14 text-lg rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all bg-primary text-primary-foreground font-semibold"
            >
              {isShuffling ? <Shuffle className="w-5 h-5 mr-3 animate-spin" /> : <Shuffle className="w-5 h-5 mr-3" />}
              {isShuffling ? "Shuffling..." : "Shuffle List"}
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-card/80 to-muted/20 border border-border/50 min-h-[500px] relative overflow-hidden flex flex-col backdrop-blur-sm">
          <CardContent className="p-6 flex-1 flex flex-col h-full gap-4">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-medium text-muted-foreground">Shuffled Result</label>
              <Button variant="outline" size="sm" onClick={copyToClipboard} disabled={shuffled.length === 0} className="h-8">
                {copied ? <Check className="w-4 h-4 mr-2 text-green-500" /> : <Copy className="w-4 h-4 mr-2" />}
                {copied ? "Copied" : "Copy"}
              </Button>
            </div>

            <div className="flex-1 w-full bg-background/50 rounded-xl border border-border/50 p-4 overflow-y-auto custom-scrollbar relative">
              {shuffled.length === 0 ? (
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                  Your shuffled list will appear here
                </div>
              ) : (
                <ul className="space-y-2">
                  <AnimatePresence>
                    {shuffled.map((item, index) => (
                      <motion.li
                        key={`${item}-${index}-${isShuffling}`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03 }}
                        className="bg-card px-4 py-3 rounded-lg border border-border/50 flex items-center gap-4 shadow-sm"
                      >
                        <span className="text-xs text-muted-foreground w-6 text-right">{index + 1}.</span>
                        <span className="font-medium">{item}</span>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
