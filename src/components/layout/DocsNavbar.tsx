import { Link, useLocation } from "react-router-dom"

export function DocsNavbar() {
  const location = useLocation()

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0e0e0e]/80 backdrop-blur-xl shadow-[0_0_40px_-10px_rgba(204,151,255,0.08)] flex justify-between items-center px-7 py-4 max-w-full mx-auto border-b border-white/5">
      <div className="flex items-center gap-8">
        <Link to="/" className="text-2xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-[#cc97ff] to-[#699cff] font-headline italic">
          randØm
        </Link>
        <div className="hidden md:flex gap-6">
          <Link className={`font-headline font-bold tracking-tight transition-colors ${location.pathname === '/docs' ? 'text-[#cc97ff] border-b-2 border-[#cc97ff] pb-1' : 'text-[#adaaaa] hover:text-[#cc97ff]'}`} to="/docs">Docs</Link>
          <Link className={`font-headline font-bold tracking-tight transition-colors ${location.pathname === '/changelog' ? 'text-[#cc97ff] border-b-2 border-[#cc97ff] pb-1' : 'text-[#adaaaa] hover:text-[#cc97ff]'}`} to="/changelog">Changelog</Link>
          <Link className={`font-headline font-bold tracking-tight transition-colors ${location.pathname === '/community' ? 'text-[#cc97ff] border-b-2 border-[#cc97ff] pb-1' : 'text-[#adaaaa] hover:text-[#cc97ff]'}`} to="/community">Community</Link>
          <Link className={`font-headline font-bold tracking-tight transition-colors ${location.pathname === '/status' ? 'text-[#cc97ff] border-b-2 border-[#cc97ff] pb-1' : 'text-[#adaaaa] hover:text-[#cc97ff]'}`} to="/status">Status</Link>
        </div>
      </div>
      <div className="flex items-center gap-4 hidden md:flex">
        <Link to="/dashboard" className="px-5 py-2 bg-gradient-to-br from-[#cc97ff] to-[#699cff] text-on-primary-fixed font-bold rounded shadow-[0_0_15px_rgba(204,151,255,0.3)] hover:brightness-110 active:scale-95 transition-all">Sign Up</Link>
      </div>
      
      {/* Mobile nav toggle could go here, omitting for brevity */}
      <div className="md:hidden flex items-center gap-4">
        <span className="material-symbols-outlined text-[#adaaaa] cursor-pointer">menu</span>
      </div>
    </nav>
  )
}
