import { Link } from "react-router-dom"

export function DocsFooter() {
  return (
    <footer className="w-full bg-[#0e0e0e] py-12 px-7 border-t border-[#262626]/15 flex flex-col md:flex-row justify-between items-center gap-8 z-40 relative">
      <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
        <span className="text-lg font-bold text-[#cc97ff] font-headline">randØm</span>
        <p className="font-label text-xs text-[#adaaaa]">© 2024 Kinetic Ether. Mathematical Precision.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-8">
        <Link className="font-label text-xs text-[#adaaaa] hover:text-[#699cff] transition-colors" to="#">Privacy</Link>
        <Link className="font-label text-xs text-[#adaaaa] hover:text-[#699cff] transition-colors" to="#">Terms</Link>
        <Link className="font-label text-xs text-[#adaaaa] hover:text-[#699cff] transition-colors" to="#">Security</Link>
        <a className="font-label text-xs text-[#adaaaa] hover:text-[#699cff] transition-colors" href="https://github.com/Gxnza48/rand0m" target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </footer>
  )
}
