import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { tools, ToolCategory } from "@/lib/tools"
// import { FadeIn, SlideUp } from "@/components/animations"

const CATEGORIES: ("All" | ToolCategory)[] = ["All", "Selection", "Games", "Events", "Creative", "Utility"]

export function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<"All" | ToolCategory>("All")
  const navigate = useNavigate()

  const filteredTools = tools.filter((tool) => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || tool.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // Group by color for the dynamic rendering matching the new UI
  const colorMap = ["primary", "secondary", "tertiary"]

  return (
    <div className="container py-12 max-w-7xl mx-auto space-y-12 animate-in fade-in duration-500">
      
      {/* Header Section */}
      <section className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div className="max-w-2xl">
          <h1 className="font-headline text-5xl font-extrabold tracking-tight mb-4">Probability at your fingertips</h1>
          <p className="text-on-surface-variant text-lg">Your complete arsenal for randomization. Search, filter, and launch engines instantly.</p>
        </div>
        <Button 
          onClick={() => {
            const randomTool = tools[Math.floor(Math.random() * tools.length)]
            navigate(randomTool.path)
          }}
          className="kinetic-gradient text-white rounded-full px-8 py-6 font-bold shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined mr-2">casino</span> Surprise me
        </Button>
      </section>

      {/* Filters and Search */}
      <section className="bg-surface-container-low p-6 rounded-3xl border border-outline-variant/10 flex flex-col md:flex-row gap-6 items-center sticky top-24 z-30 shadow-2xl shadow-black/50 backdrop-blur-xl">
        <div className="relative w-full md:w-96">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
          <Input 
            placeholder="Search engines..." 
            className="pl-12 bg-surface border-outline-variant/20 rounded-xl h-12 focus-visible:ring-primary/50 font-medium"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                selectedCategory === category 
                  ? "bg-primary text-black shadow-lg shadow-primary/20 scale-105" 
                  : "bg-surface text-on-surface-variant border border-outline-variant/20 hover:text-white hover:border-outline-variant/50"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Tools Grid */}
      <section className="min-h-[500px]">
        {filteredTools.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            className="flex flex-col items-center justify-center text-center p-20 bg-surface-container-low rounded-3xl border border-outline-variant/10 border-dashed"
          >
            <span className="material-symbols-outlined text-[100px] text-outline opacity-20 mb-6 animate-pulse">search_off</span>
            <h3 className="text-2xl font-bold font-headline mb-2">No engines found</h3>
            <p className="text-on-surface-variant mb-6">We couldn't find anything matching "{searchQuery}" in {selectedCategory}.</p>
            <Button variant="outline" onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }} className="rounded-xl border-outline-variant/20 hover:bg-surface-bright">
              Clear filters
            </Button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredTools.map((tool, index) => {
                const colorTheme = colorMap[index % colorMap.length]
                return (
                  <motion.div
                    key={tool.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25, delay: index * 0.05 }}
                    onClick={() => navigate(tool.path)}
                    className="group p-8 rounded-3xl bg-surface-container border border-outline-variant/10 hover:bg-surface-bright transition-all duration-300 hover:scale-[1.02] cursor-pointer relative overflow-hidden flex flex-col min-h-[220px]"
                  >
                    <div className="flex justify-between items-start mb-6 w-full">
                      <div className={`w-14 h-14 rounded-2xl bg-${colorTheme}/20 flex items-center justify-center text-${colorTheme} transition-transform group-hover:rotate-12`}>
                        <span className="material-symbols-outlined text-3xl">{tool.icon}</span>
                      </div>
                      <div className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant bg-surface/50 px-3 py-1 rounded-full border border-outline-variant/10">
                        {tool.category}
                      </div>
                    </div>
                    <h4 className="text-2xl font-bold font-headline mb-3 tracking-tight">{tool.name}</h4>
                    <p className="text-on-surface-variant text-sm leading-relaxed mb-6 flex-1">{tool.description}</p>
                    <div className="flex items-center text-sm font-bold tracking-widest text-[#adaaaa] group-hover:text-white transition-colors">
                      LAUNCH <span className="material-symbols-outlined text-base ml-2 group-hover:translate-x-2 transition-transform">arrow_forward</span>
                    </div>
                    <div className={`absolute bottom-0 left-0 h-1.5 w-0 bg-${colorTheme} group-hover:w-full transition-all duration-500 ease-out`}></div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        )}
      </section>

    </div>
  )
}
