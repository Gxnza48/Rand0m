import { Outlet, Link, useLocation } from "react-router-dom"
import { useEffect, useState } from "react"
import Lenis from "lenis"

export function Layout() {
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const lenis = new Lenis()

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => lenis.destroy()
  }, [])

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary selection:text-on-primary font-body text-on-surface relative">
      
      {/* Immersive Background Elements */}
      <div className="noise-texture"></div>
      <div className="orb w-[500px] h-[500px] bg-primary top-[-10%] left-[-10%]"></div>
      <div className="orb w-[400px] h-[400px] bg-secondary bottom-[20%] right-[-5%]" style={{ animationDuration: '25s' }}></div>
      <div className="orb w-[300px] h-[300px] bg-tertiary top-[40%] left-[40%] opacity-20" style={{ animationDuration: '30s' }}></div>

      {/* Top Navigation Shell */}
      <nav className="fixed top-0 w-full z-50 bg-surface/60 backdrop-blur-xl dark:bg-[#0e0e0e]/60 shadow-[0_20px_40px_-15px_rgba(204,151,255,0.08)]">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <Link to="/" className="text-2xl font-black tracking-tighter text-white font-manrope italic flex items-center gap-1">
            rand<span className="text-primary">Ø</span>m
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className={`font-medium transition-all duration-300 ${location.pathname === '/' ? 'text-white border-b-2 border-primary pb-1' : 'text-[#adaaaa] hover:text-white hover:brightness-125'}`}>Features</Link>
            <Link to="/dashboard" className={`font-medium transition-all duration-300 ${location.pathname === '/dashboard' ? 'text-white border-b-2 border-primary pb-1' : 'text-[#adaaaa] hover:text-white hover:brightness-125'}`}>Apps</Link>
            <Link to="/developers" className={`font-medium transition-all duration-300 ${location.pathname === '/developers' ? 'text-white border-b-2 border-primary pb-1' : 'text-[#adaaaa] hover:text-white hover:brightness-125'}`}>Developers</Link>
            <Link to="/pricing" className={`font-medium transition-all duration-300 ${location.pathname === '/pricing' ? 'text-white border-b-2 border-primary pb-1' : 'text-[#adaaaa] hover:text-white hover:brightness-125'}`}>Pricing</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="hidden md:flex pricing-gradient text-on-primary-container px-6 py-2.5 rounded font-bold hover:brightness-110 transition-all scale-95 active:scale-90">
              Get Started
            </Link>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white p-2">
              <span className="material-symbols-outlined text-3xl">{isMenuOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>
      </nav>
        
      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-surface-container-high/95 backdrop-blur-xl border-b border-white/10 z-50 flex flex-col p-6 gap-6 animate-in slide-in-from-top-4 fade-in">
          <Link onClick={() => setIsMenuOpen(false)} to="/" className="text-xl font-bold font-headline text-white border-b border-white/5 pb-4">Features</Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/dashboard" className="text-xl font-bold font-headline text-white border-b border-white/5 pb-4">Apps</Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/developers" className="text-xl font-bold font-headline text-white border-b border-white/5 pb-4">Developers</Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/pricing" className="text-xl font-bold font-headline text-white border-b border-white/5 pb-4">Pricing</Link>
          <Link onClick={() => setIsMenuOpen(false)} to="/dashboard" className="pricing-gradient text-on-primary-container text-center px-6 py-4 rounded font-bold text-lg hover:brightness-110 transition-all mt-4 shadow-[0_0_20px_rgba(204,151,255,0.3)]">
            Get Started
          </Link>
        </div>
      )}

      {/* Main Content */}
      <main className="relative pt-44 flex-1 flex flex-col">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[#262626]/15 bg-[#0e0e0e] dark:bg-[#0e0e0e] mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-12 py-16 gap-8 max-w-7xl mx-auto z-10 relative">
          <div className="flex flex-col gap-3">
            <div className="text-lg font-bold text-white font-manrope italic">rand<span className="text-primary">Ø</span>m</div>
            <p className="font-label uppercase tracking-widest text-[10px] text-[#adaaaa]">
              © {new Date().getFullYear()} rand0m. The Kinetic Ether.
            </p>
            <a
              href="https://github.com/Gxnza48"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 font-label text-[10px] text-on-surface-variant hover:text-primary transition-colors group"
            >
              <i className="devicon-github-original text-sm group-hover:text-primary transition-colors"></i>
              Developed by Gxnza48
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <Link to="/" className="font-label uppercase tracking-widest text-[10px] text-[#adaaaa] hover:text-[#cc97ff] transition-colors opacity-80 hover:opacity-100">Privacy</Link>
            <Link to="/" className="font-label uppercase tracking-widest text-[10px] text-[#adaaaa] hover:text-[#cc97ff] transition-colors opacity-80 hover:opacity-100">Terms</Link>
            <Link to="/docs" className="font-label uppercase tracking-widest text-[10px] text-[#adaaaa] hover:text-[#cc97ff] transition-colors opacity-80 hover:opacity-100">Docs</Link>
            <Link to="/status" className="font-label uppercase tracking-widest text-[10px] text-[#adaaaa] hover:text-[#cc97ff] transition-colors opacity-80 hover:opacity-100">Status</Link>
            <a href="https://github.com/Gxnza48/Rand0m" target="_blank" rel="noreferrer" className="font-label uppercase tracking-widest text-[10px] text-[#adaaaa] hover:text-[#cc97ff] transition-colors opacity-80 hover:opacity-100">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
