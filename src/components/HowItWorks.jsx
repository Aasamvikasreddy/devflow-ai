import { BrainCircuit, SearchCheck, WandSparkles } from 'lucide-react'

const steps = [
  { number: '01', title: 'Understand', description: 'Get instant context around unfamiliar code.', icon: BrainCircuit },
  { number: '02', title: 'Analyze', description: 'Let AI identify bugs, risks and improvement opportunities.', icon: SearchCheck },
  { number: '03', title: 'Improve', description: 'Apply suggestions and ship cleaner code.', icon: WandSparkles },
]

function HowItWorks() {
  return (
    <section id="how-it-works" className="px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-xl"><p className="text-sm font-medium text-violet-300">A clearer path from problem to pull request.</p><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">Work through code with confidence.</h2></div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map(({ number, title, description, icon: Icon }) => (
            <article key={number} className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] p-6 sm:p-7">
              <span className="absolute right-6 top-5 text-5xl font-semibold tracking-[-0.08em] text-white/5">{number}</span>
              <span className="grid size-11 place-items-center rounded-xl border border-violet-300/15 bg-violet-300/8 text-violet-200"><Icon size={21} /></span>
              <h3 className="mt-8 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-6 text-slate-400">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
