import { ArrowRight } from 'lucide-react'

function CTA() {
  return (
    <section id="get-started" className="px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-violet-300/15 bg-[radial-gradient(circle_at_20%_20%,rgba(137,113,255,0.18),transparent_34%),linear-gradient(135deg,#101a35,#0d1426)] px-6 py-14 text-center sm:px-12 sm:py-20">
        <p className="text-sm font-medium text-violet-200">DevFlow AI</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">Build with confidence.</h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-300">Bring clarity to complex code, make stronger decisions, and keep your momentum from first idea to final review.</p>
        <a className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-violet-200" href="#top">Start Building <ArrowRight aria-hidden="true" size={17} /></a>
      </div>
    </section>
  )
}

export default CTA
