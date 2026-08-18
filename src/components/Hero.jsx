import { ArrowRight, Sparkles } from 'lucide-react'

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-5 pb-14 pt-16 sm:pt-24 lg:px-8 lg:pb-20 lg:pt-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-96 max-w-4xl bg-[radial-gradient(ellipse_at_center,_rgba(109,83,255,0.2),_transparent_65%)]" />
      <div className="mx-auto max-w-4xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-300/8 px-3 py-1.5 text-xs font-medium text-violet-200"><Sparkles aria-hidden="true" size={14} /> AI-powered developer workspace</div>
        <h1 className="mx-auto max-w-3xl text-4xl font-semibold leading-[1.06] tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl lg:leading-[1.02]">Ship better code with an <span className="bg-linear-to-r from-violet-200 to-violet-400 bg-clip-text text-transparent">AI teammate.</span></h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">Understand complex code, catch issues faster, and turn ideas into production-ready solutions.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-violet-300 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-violet-200" href="#get-started">Start Building <ArrowRight aria-hidden="true" size={17} /></a>
          <a className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/12 px-5 text-sm font-medium text-slate-200 transition-colors hover:border-white/25 hover:bg-white/5" href="#product">Explore the workspace</a>
        </div>
        <p className="mt-5 text-xs text-slate-500">Built for developers who want more clarity in every commit.</p>
      </div>
    </section>
  )
}

export default Hero
