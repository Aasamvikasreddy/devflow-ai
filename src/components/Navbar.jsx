import { useState } from 'react'
import { Braces, Menu, X } from 'lucide-react'

const navigation = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Product', href: '#product' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#070b16]/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8" aria-label="Primary navigation">
        <a className="flex items-center gap-2 text-base font-semibold tracking-tight text-white" href="#top">
          <span className="grid size-8 place-items-center rounded-lg bg-violet-300 text-[#090d1a]"><Braces aria-hidden="true" size={18} strokeWidth={2.5} /></span>
          DevFlow AI
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => <a key={item.label} className="text-sm text-slate-400 transition-colors hover:text-white" href={item.href}>{item.label}</a>)}
        </div>
        <div className="hidden items-center gap-5 md:flex">
          <a className="text-sm text-slate-300 transition-colors hover:text-white" href="#login">Login</a>
          <a className="rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-violet-200" href="#get-started">Get Started</a>
        </div>
        <button className="grid size-10 place-items-center rounded-lg border border-white/10 text-white md:hidden" type="button" aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {isOpen && (
        <div className="border-t border-white/8 bg-[#090e1d] px-5 py-4 md:hidden">
          <div className="mx-auto grid max-w-7xl gap-1">
            {navigation.map((item) => <a key={item.label} className="rounded-lg px-3 py-3 text-sm text-slate-300 hover:bg-white/5" href={item.href} onClick={closeMenu}>{item.label}</a>)}
            <a className="rounded-lg px-3 py-3 text-sm text-slate-300 hover:bg-white/5" href="#login" onClick={closeMenu}>Login</a>
            <a className="mt-2 rounded-lg bg-white px-4 py-3 text-center text-sm font-semibold text-slate-950" href="#get-started" onClick={closeMenu}>Get Started</a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
