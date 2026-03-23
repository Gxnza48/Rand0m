import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { GoogleGenerativeAI } from "@google/generative-ai"
import { motion } from "framer-motion"

export function Landing() {
  const navigate = useNavigate()
  
  const [prompt, setPrompt] = useState("")
  const [aiLoading, setAiLoading] = useState(false)
  const [aiResponse, setAiResponse] = useState<string | null>(null)

  const handleAiSubmit = async () => {
    if (!prompt.trim()) return;
    setAiLoading(true);
    setAiResponse(null);
    try {
      const genAI = new GoogleGenerativeAI("AIzaSyC6q2e89ONaW5qjWVwPCIekGfJUxySqIss");
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      const promptText = `The user is asking a randomization app AI to randomize: "${prompt}". If their request is a direct task (like picking a number, deciding something, mapping an outcome, or flipping a coin), DO IT DIRECTLY and return the result. If they want ideas, return 3 creative options. Keep the response extremely brief, highly punchy, styled with a cyberpunk/futuristic aesthetic, and formatted as a markdown bulleted list. Act entirely as the 'rand0m' core AI.`;
      const result = await model.generateContent(promptText);
      const text = result.response.text();
      setAiResponse(text);
    } catch (e) {
      setAiResponse("Failed to connect to the kinetic probability engine.");
    } finally {
      setAiLoading(false);
    }
  }
  
  return (
    <div className="w-full relative pb-32">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-10">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-primary animate-ping"></span>
            <span className="text-[10px] font-label tracking-[0.3em] uppercase text-primary/80 font-bold">Entropy Protocol Alpha</span>
          </div>
          <h1 className="font-headline text-5xl md:text-[5.5rem] font-black tracking-tighter leading-[0.85]">
            Master the<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-tertiary italic">Chaos.</span>
          </h1>
          <p className="text-on-surface-variant text-xl md:text-2xl max-w-lg leading-relaxed font-light">
            The world's most sophisticated probability engine. Precision-engineered for high-stakes decisions and elite digital experiences.
          </p>
          <div className="flex flex-wrap gap-5 pt-4">
            <Link to="/dashboard" className="kinetic-gradient px-10 py-5 rounded-xl font-bold text-lg text-white kinetic-glow transition-all hover:-translate-y-1 active:scale-95 shadow-xl shadow-primary/25">
              Initialize Engine
            </Link>
            <Link to="/docs" className="bg-white/5 backdrop-blur-md px-10 py-5 rounded-xl font-bold text-lg text-white border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-1 active:scale-95">
              Documentation
            </Link>
          </div>
        </div>
        
        {/* Redesigned Hero Visual: Entropy Sphere */}
        <div className="relative flex justify-center items-center h-[350px] md:h-[500px]">
          <div className="relative w-full h-full flex items-center justify-center scale-75 md:scale-100">
            {/* The Sphere Core */}
            <div className="sphere-core w-40 h-40 rounded-full z-20 flex items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-white">hub</span>
            </div>
            
            {/* Orbital Rings */}
            <div className="sphere-layer w-64 h-64 border-dashed border-primary/40" style={{ animationDuration: '15s' }}></div>
            <div className="sphere-layer w-80 h-80 border-secondary/20 border-2" style={{ animationDuration: '25s', animationDirection: 'reverse' }}></div>
            <div className="sphere-layer w-[400px] h-[400px] border-white/5" style={{ animationDuration: '40s' }}></div>
            
            {/* Floating Data Points (Translucent Dice/Brackets) */}
            <div className="absolute top-10 right-20 glass-panel p-4 rounded-xl border border-white/10 rotate-12 animate-bounce transition-all duration-[3000ms]">
              <span className="material-symbols-outlined text-secondary text-3xl">casino</span>
            </div>
            <div className="absolute bottom-20 left-10 glass-panel p-5 rounded-xl border border-white/10 -rotate-6 animate-pulse transition-all">
              <span className="material-symbols-outlined text-tertiary text-4xl">account_tree</span>
            </div>
            <div className="absolute top-1/2 left-0 glass-panel p-3 rounded-xl border border-white/10 -translate-x-12 opacity-50">
              <span className="material-symbols-outlined text-primary text-2xl">data_exploration</span>
            </div>
            
            {/* Light Trails (SVGs) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30" viewBox="0 0 500 500">
              <path className="animate-[dash_5s_linear_infinite]" d="M100,250 Q250,50 400,250 T700,250" fill="none" stroke="url(#grad1)" strokeDasharray="10, 20" strokeWidth="2"></path>
              <defs>
                <linearGradient id="grad1" x1="0%" x2="100%" y1="0%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#cc97ff', stopOpacity: 0 }}></stop>
                  <stop offset="50%" style={{ stopColor: '#699cff', stopOpacity: 1 }}></stop>
                  <stop offset="100%" style={{ stopColor: '#ff95a0', stopOpacity: 0 }}></stop>
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="max-w-7xl mx-auto px-8 mt-48">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.8 }} className="glass-panel rounded-2xl p-16 border border-white/5 flex flex-col md:flex-row justify-between items-center gap-12 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="space-y-3 text-center md:text-left relative z-10">
            <h3 className="font-headline text-4xl font-bold tracking-tight text-white">The standard for chaos.</h3>
            <p className="text-on-surface-variant font-label text-xs uppercase tracking-[0.4em] font-bold">Trusted globally by 10k+ elite innovators</p>
          </div>
          <div className="flex gap-20 relative z-10">
            <div className="text-center group/stat">
              <div className="text-5xl font-black font-manrope text-primary transition-transform group-hover/stat:scale-110">100k+</div>
              <div className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mt-2">Daily Operations</div>
            </div>
            <div className="text-center group/stat">
              <div className="text-5xl font-black font-manrope text-secondary transition-transform group-hover/stat:scale-110">99.9%</div>
              <div className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant mt-2">Entropy Fidelity</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Featured Mini Apps Grid */}
      <section className="max-w-7xl mx-auto px-8 section-gap">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="font-headline text-5xl font-extrabold tracking-tight mb-5">Probability, perfected</h2>
            <p className="text-on-surface-variant text-lg">Six precision engines designed for every scale, from intimate decisions to global tournaments.</p>
          </div>
          <Link to="/dashboard" className="text-primary font-label font-bold text-sm tracking-[0.2em] flex items-center gap-3 group px-4 py-2 hover:bg-primary/10 rounded-full transition-all">
            VIEW ALL ENGINES <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Number Generator", text: "Truly random integer sets with cryptographic seeds and advanced filtering.", color: "primary", icon: "pin", path: "/tool/rng" },
            { title: "Wheel Spinner", text: "High-fidelity visual decision making with weighted sectors and physics.", color: "secondary", icon: "progress_activity", path: "/tool/wheel-spinner" },
            { title: "Tournament Gen", text: "Professional bracket management for up to 256 entities with seed logic.", color: "tertiary", icon: "trophy", path: "/tool/tournament" },
            { title: "Giveaway Picker", text: "Provably fair winner selection from social data or custom datasets.", color: "primary", icon: "redeem", path: "/tool/giveaway-picker" },
            { title: "Dice Roller", text: "Physically simulated 3D rolling for tabletop gaming and RNG testing.", color: "secondary", icon: "casino", path: "/tool/dice-roller" },
            { title: "Decision Maker", text: "Smart logic choosers designed to eradicate analysis paralysis instantly.", color: "tertiary", icon: "psychology_alt", path: "/tool/decision-maker" }
          ].map((feature, i) => (
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5, delay: i * 0.1 }} key={i} onClick={() => navigate(feature.path)} className={`group p-10 rounded-2xl bg-surface-container/40 backdrop-blur-sm border border-white/5 hover:border-${feature.color}/30 transition-all duration-500 hover:-translate-y-2 cursor-pointer`}>
              <div className={`w-14 h-14 rounded-xl bg-${feature.color}/10 flex items-center justify-center mb-8 text-${feature.color} shadow-inner`}>
                <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
              </div>
              <h4 className="text-2xl font-bold mb-3 text-white">{feature.title}</h4>
              <p className="text-on-surface-variant leading-relaxed mb-8">{feature.text}</p>
              <div className="h-[2px] w-full bg-white/5 overflow-hidden">
                <div className={`h-full w-0 bg-${feature.color} group-hover:w-full transition-all duration-700`}></div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why rand0m: 4 columns */}
      <section className="bg-surface-container-low/50 backdrop-blur-md py-32 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          <div className="space-y-6 group">
            <span className="material-symbols-outlined text-primary text-4xl block transition-transform group-hover:scale-110">bolt</span>
            <h5 className="font-bold text-xl text-white">Instant results</h5>
            <p className="text-on-surface-variant text-sm leading-relaxed">Microsecond processing from seed to output. Zero latency at any scale.</p>
          </div>
          <div className="space-y-6 group">
            <span className="material-symbols-outlined text-secondary text-4xl block transition-transform group-hover:scale-110">auto_awesome</span>
            <h5 className="font-bold text-xl text-white">Elite Interface</h5>
            <p className="text-on-surface-variant text-sm leading-relaxed">Motion-driven, high-fidelity dark UI designed for the modern web.</p>
          </div>
          <div className="space-y-6 group">
            <span className="material-symbols-outlined text-tertiary text-4xl block transition-transform group-hover:scale-110">security</span>
            <h5 className="font-bold text-xl text-white">Smart Entropy</h5>
            <p className="text-on-surface-variant text-sm leading-relaxed">Cryptographically secure randomization for verifiable fairness.</p>
          </div>
          <div className="space-y-6 group">
            <span className="material-symbols-outlined text-primary text-4xl block transition-transform group-hover:scale-110">devices</span>
            <h5 className="font-bold text-xl text-white">Universal Sync</h5>
            <p className="text-on-surface-variant text-sm leading-relaxed">Seamlessly transition your tools across every digital touchpoint.</p>
          </div>
        </div>
      </section>

      {/* AI Section */}
      <section className="max-w-7xl mx-auto px-8 section-gap">
        <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-low border border-white/10 p-16">
          <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[15rem] text-primary">smart_toy</span>
          </div>
          <div className="max-w-2xl relative z-10">
            <div className="font-label text-[10px] font-bold uppercase tracking-[0.4em] text-secondary mb-6">NEURAL ENTROPY v3.4</div>
            <h2 className="font-headline text-3xl md:text-5xl font-black mb-6 md:mb-8 leading-tight">Prompt your probability.</h2>
            <p className="text-on-surface-variant mb-10 text-xl leading-relaxed">Describe your scenario and rand0m's AI will configure the optimal weighting and logic for your specific needs.</p>
            
            <div className="relative group flex flex-col md:block">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-xl blur opacity-25 group-focus-within:opacity-75 transition-opacity hidden md:block"></div>
              <input 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAiSubmit()}
                className="relative w-full bg-surface-container-low md:bg-[#0e0e0e]/80 backdrop-blur-xl border border-white/10 md:border-none rounded-xl py-5 px-6 md:py-7 md:px-10 text-white focus:ring-1 focus:ring-primary transition-all md:pr-48 placeholder:text-outline/50 text-base md:text-lg mb-4 md:mb-0" 
                placeholder="What do you want to randomize?" 
                type="text"
              />
              <div className="md:absolute right-3 top-1/2 md:-translate-y-1/2">
                <button onClick={handleAiSubmit} disabled={aiLoading} className="w-full md:w-auto kinetic-gradient text-on-primary px-8 py-4 md:py-3.5 rounded-xl md:rounded-full font-bold flex items-center justify-center gap-3 shadow-lg hover:brightness-110 transition-all disabled:opacity-50">
                  {aiLoading ? 'Thinking...' : 'Ask AI'} <span className="material-symbols-outlined text-sm">send</span>
                </button>
              </div>
            </div>
            
            {aiResponse && (
              <div className="mt-8 p-6 glass-card rounded-xl border border-primary/30 text-left animate-in fade-in slide-in-from-bottom-4">
                <div className="font-label text-xs uppercase tracking-widest text-primary mb-2">Neural Output</div>
                <div className="text-on-surface-variant text-sm whitespace-pre-wrap leading-relaxed">
                  {aiResponse}
                </div>
              </div>
            )}
            
            <div className="mt-10 flex flex-wrap gap-6">
              <span onClick={() => setPrompt("Randomize my Spotify playlist by mood")} className="text-[10px] font-label text-on-surface-variant uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full cursor-pointer hover:text-white transition-colors border border-white/5 hover:border-white/20">Try: "Randomize my Spotify playlist by mood"</span>
              <span onClick={() => setPrompt("50 Cyberpunk character traits")} className="text-[10px] font-label text-on-surface-variant uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full cursor-pointer hover:text-white transition-colors border border-white/5 hover:border-white/20">Try: "50 Cyberpunk character traits"</span>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="max-w-7xl mx-auto px-8 section-gap">
        <h2 className="font-headline text-3xl font-bold mb-16 text-center italic tracking-tight opacity-80">Engineered for elite workflows</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          <div className="flex flex-col items-center justify-center p-10 bg-surface-container/30 backdrop-blur-sm rounded-2xl border border-white/5 hover:border-secondary/40 transition-all hover:-translate-y-1 group">
            <span className="material-symbols-outlined text-4xl mb-4 text-secondary group-hover:scale-110 transition-transform">stream</span>
            <span className="font-bold text-sm tracking-widest uppercase">Streamers</span>
          </div>
          <div className="flex flex-col items-center justify-center p-10 bg-surface-container/30 backdrop-blur-sm rounded-2xl border border-white/5 hover:border-primary/40 transition-all hover:-translate-y-1 group">
            <span className="material-symbols-outlined text-4xl mb-4 text-primary group-hover:scale-110 transition-transform">school</span>
            <span className="font-bold text-sm tracking-widest uppercase">Students</span>
          </div>
          <div className="flex flex-col items-center justify-center p-10 bg-surface-container/30 backdrop-blur-sm rounded-2xl border border-white/5 hover:border-tertiary/40 transition-all hover:-translate-y-1 group">
            <span className="material-symbols-outlined text-4xl mb-4 text-tertiary group-hover:scale-110 transition-transform">cast_for_education</span>
            <span className="font-bold text-sm tracking-widest uppercase">Teachers</span>
          </div>
          <div className="flex flex-col items-center justify-center p-10 bg-surface-container/30 backdrop-blur-sm rounded-2xl border border-white/5 hover:border-secondary/40 transition-all hover:-translate-y-1 group">
            <span className="material-symbols-outlined text-4xl mb-4 text-secondary group-hover:scale-110 transition-transform">diversity_3</span>
            <span className="font-bold text-sm tracking-widest uppercase">Socials</span>
          </div>
          <div className="flex flex-col items-center justify-center p-10 bg-surface-container/30 backdrop-blur-sm rounded-2xl border border-white/5 hover:border-primary/40 transition-all hover:-translate-y-1 group">
            <span className="material-symbols-outlined text-4xl mb-4 text-primary group-hover:scale-110 transition-transform">event</span>
            <span className="font-bold text-sm tracking-widest uppercase">Events</span>
          </div>
        </div>
      </section>

      {/* Enhanced Interactive Demo Mini */}
      <section className="max-w-5xl mx-auto px-8 section-gap">
        <div className="relative p-[1px] rounded-3xl overflow-hidden bg-gradient-to-br from-white/20 via-transparent to-white/5">
          <div className="glass-panel rounded-3xl p-10 md:p-20 relative overflow-hidden text-center bg-[#0e0e0e]/40">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] -z-10"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 blur-[100px] -z-10"></div>
            
            <div className="mb-12 inline-block">
              <span className="font-label text-[10px] font-bold uppercase tracking-[0.5em] text-white/40">Test the Engine Core</span>
            </div>
            
            <div className="flex flex-col items-center gap-12 relative z-10">
              <div className="relative group cursor-pointer" onClick={() => navigate('/tool/rng')}>
                <div className="absolute -inset-8 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all"></div>
                <div className="text-[6rem] md:text-[10rem] font-black font-manrope tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 select-none">
                  42
                </div>
              </div>
              
              <div className="flex flex-col items-center gap-8">
                <button onClick={() => navigate('/tool/rng')} className="kinetic-gradient px-12 py-6 rounded-full font-bold text-white text-xl shadow-2xl hover:scale-105 active:scale-95 transition-all kinetic-glow">
                  Generate Random Number
                </button>
                <div className="flex flex-col md:flex-row gap-4 md:gap-10 items-center justify-center border border-white/10 rounded-2xl md:rounded-full px-6 md:px-8 py-4 md:py-3 bg-white/5 text-on-surface-variant font-label text-[10px] uppercase tracking-[0.2em] font-bold">
                  <span>Range: 1 - 100</span>
                  <span className="hidden md:block w-1 h-1 rounded-full bg-white/20"></span>
                  <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Cryptographic</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-8 py-40">
        <div className="relative rounded-[3rem] overflow-hidden bg-surface-container-highest p-[2px] bg-gradient-to-r from-primary/40 via-secondary/40 to-tertiary/40">
          <div className="bg-surface p-24 md:p-32 rounded-[3rem] flex flex-col items-center text-center relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50"></div>
            
            <h2 className="font-headline text-5xl md:text-[6.5rem] font-black mb-10 leading-tight tracking-tighter relative z-10">
              Start randomizing<br/><span className="italic text-primary">now.</span>
            </h2>
            <p className="text-on-surface-variant text-lg md:text-2xl max-w-2xl mb-16 font-light relative z-10">
              Step into the future of probability. Join 10,000+ power users leveraging high-fidelity entropy for every decision.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-8 relative z-10">
              <Link to="/dashboard" className="kinetic-gradient px-14 py-6 rounded-full font-bold text-2xl text-white kinetic-glow transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-primary/30">
                Initialize Free Account
              </Link>
            </div>
            
            <div className="mt-20 relative z-10 opacity-70">
              <span className="font-label text-[10px] font-bold uppercase tracking-[0.4em] text-white">Join the Kinetic Engine</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
