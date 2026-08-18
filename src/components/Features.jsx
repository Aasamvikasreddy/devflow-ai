import { Bug, Code2, FileSearch, GitPullRequest, ShieldCheck, Workflow } from 'lucide-react'

const features = [
  { title: 'AI Code Analysis', description: 'Surface the important context behind every change.', icon: FileSearch },
  { title: 'Bug Detection', description: 'Catch fragile patterns before they reach review.', icon: Bug },
  { title: 'Code Explanation', description: 'Turn dense logic into a clear, useful walkthrough.', icon: Code2 },
  { title: 'Security Insights', description: 'See potential risks while you still have room to address them.', icon: ShieldCheck },
  { title: 'Refactoring Suggestions', description: 'Find simpler, safer ways to evolve existing code.', icon: GitPullRequest },
  { title: 'Developer Workflow', description: 'Keep analysis, decisions, and changes close to your work.', icon: Workflow },
]

function Features() {
  return (
    <section id="features" className="border-y border-white/8 bg-[#0a1020] px-5 py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><div className="max-w-xl"><p className="text-sm font-medium text-violet-300">Built for the work behind the work.</p><h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">An AI teammate that meets you in the details.</h2></div><p className="max-w-sm text-sm leading-6 text-slate-400">Thoughtful assistance for the moments where another perspective makes the difference.</p></div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ title, description, icon: Icon }) => (
            <article key={title} className="group rounded-xl border border-white/9 bg-[#0d1426] p-5 transition-colors hover:border-violet-300/30 hover:bg-[#101932] sm:p-6">
              <span className="grid size-10 place-items-center rounded-lg bg-white/5 text-violet-300"><Icon size={19} /></span>
              <h3 className="mt-6 text-base font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
