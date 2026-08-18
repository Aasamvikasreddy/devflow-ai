import { Braces } from 'lucide-react'

const links = [
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Documentation', href: '#documentation' },
  { label: 'GitHub', href: '#github' },
  { label: 'Privacy', href: '#privacy' },
]

function Footer() {
  return (
    <footer className="border-t border-white/8 px-5 py-10 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div><a className="flex items-center gap-2 text-base font-semibold text-white" href="#top"><span className="grid size-8 place-items-center rounded-lg bg-violet-300 text-[#090d1a]"><Braces aria-hidden="true" size={18} /></span>DevFlow AI</a><p className="mt-3 text-sm text-slate-500">An AI-powered developer workspace.</p></div>
        <div className="flex max-w-md flex-wrap gap-x-5 gap-y-3">{links.map((link) => <a key={link.label} className="text-sm text-slate-400 transition-colors hover:text-white" href={link.href}>{link.label}</a>)}</div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/8 pt-6 text-xs text-slate-600">© 2026 DevFlow AI. Built for better code.</div>
    </footer>
  )
}

export default Footer
