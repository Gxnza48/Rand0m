import { Link } from "react-router-dom"

export function DocsFooter() {
  return (
    <footer className="w-full border-t border-[#262626]/15 bg-[#0e0e0e] mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-8 md:px-12 py-14 gap-8 max-w-7xl mx-auto relative">
        {/* Brand */}
        <div className="flex flex-col gap-3 items-center md:items-start text-center md:text-left">
          <Link to="/" className="text-lg font-bold text-white font-manrope italic">
            rand<span className="text-primary">Ø</span>m
          </Link>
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

        {/* Nav Links */}
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
          <Link to="/" className="font-label uppercase tracking-widest text-[10px] text-[#adaaaa] hover:text-[#cc97ff] transition-colors opacity-80 hover:opacity-100">Home</Link>
          <Link to="/docs" className="font-label uppercase tracking-widest text-[10px] text-[#adaaaa] hover:text-[#cc97ff] transition-colors opacity-80 hover:opacity-100">Docs</Link>
          <Link to="/changelog" className="font-label uppercase tracking-widest text-[10px] text-[#adaaaa] hover:text-[#cc97ff] transition-colors opacity-80 hover:opacity-100">Changelog</Link>
          <Link to="/community" className="font-label uppercase tracking-widest text-[10px] text-[#adaaaa] hover:text-[#cc97ff] transition-colors opacity-80 hover:opacity-100">Community</Link>
          <Link to="/status" className="font-label uppercase tracking-widest text-[10px] text-[#adaaaa] hover:text-[#cc97ff] transition-colors opacity-80 hover:opacity-100">Status</Link>
          <Link to="/pricing" className="font-label uppercase tracking-widest text-[10px] text-[#adaaaa] hover:text-[#cc97ff] transition-colors opacity-80 hover:opacity-100">Pricing</Link>
          <a href="https://github.com/Gxnza48/Rand0m" target="_blank" rel="noreferrer" className="font-label uppercase tracking-widest text-[10px] text-[#adaaaa] hover:text-[#cc97ff] transition-colors opacity-80 hover:opacity-100">GitHub</a>
        </div>
      </div>
    </footer>
  )
}
