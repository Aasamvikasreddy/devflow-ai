import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { AlertTriangle, Bot, Check, ChevronRight, FileCode2, FolderGit2, GitBranch, ShieldAlert, Sparkles } from 'lucide-react'

const files = ['auth.js', 'api.js', 'users.js', 'dashboard.js']

function ProductPreview() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.28 })
  const reduceMotion = useReducedMotion()
  const [analysisComplete, setAnalysisComplete] = useState(reduceMotion)

  useEffect(() => {
    if (!isInView) return undefined
    if (reduceMotion) {
      setAnalysisComplete(true)
      return undefined
    }

    const timer = window.setTimeout(() => setAnalysisComplete(true), 1350)
    return () => window.clearTimeout(timer)
  }, [isInView, reduceMotion])

  return (
    <section id="product" ref={sectionRef} className="relative px-5 py-16 sm:py-24 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 mx-auto h-72 max-w-5xl bg-[radial-gradient(ellipse_at_center,_rgba(91,70,211,0.12),_transparent_68%)]" />
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 flex flex-col gap-4 sm:mb-11 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="text-sm font-medium text-violet-300">See the context, not just the code.</p><h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-[-0.045em] text-white sm:text-4xl">Your workspace, with an extra set of eyes.</h2></div>
          <p className="max-w-md text-sm leading-6 text-slate-400">DevFlow AI keeps the code, the issue, and a practical path forward in the same view.</p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0a1020] shadow-[0_36px_120px_rgba(0,0,0,0.45),0_0_0_1px_rgba(160,140,255,0.03)]">
          <div className="flex items-center justify-between border-b border-white/8 bg-white/[0.018] px-4 py-3 sm:px-5"><div className="flex items-center gap-2"><span className="size-2 rounded-full bg-rose-400/80" /><span className="size-2 rounded-full bg-amber-300/80" /><span className="size-2 rounded-full bg-emerald-400/80" /></div><div className="flex items-center gap-2 text-xs text-slate-500"><GitBranch size={14} /> main <span className="ml-1 hidden rounded-full border border-white/8 px-2 py-0.5 text-[10px] sm:inline">synced</span></div></div>
          <div className="grid min-w-0 lg:grid-cols-[196px_minmax(0,1fr)_310px]">
            <aside className="hidden border-r border-white/8 bg-[#080e1b] p-4 lg:block"><div className="mb-5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500"><FolderGit2 size={14} /> Projects</div><div className="mb-5 rounded-lg border border-violet-300/15 bg-violet-300/[0.07] px-3 py-2 text-sm font-medium text-violet-100">acme-api</div><div className="space-y-1">{files.map((file, index) => <div key={file} className={`flex items-center gap-2 rounded-md px-2 py-2 text-sm ${index === 0 ? 'bg-white/[0.07] text-white shadow-sm' : 'text-slate-500'}`}><FileCode2 size={14} className={index === 0 ? 'text-violet-300' : ''} /> {file}</div>)}</div></aside>
            <div className="min-w-0 border-b border-white/8 lg:border-b-0 lg:border-r"><div className="flex items-center justify-between border-b border-white/8 bg-[#0b1325] px-4 py-3 sm:px-5"><div className="flex items-center gap-2 text-sm text-slate-200"><span className="rounded bg-violet-300/10 p-1 text-violet-300"><FileCode2 size={14} /></span> auth.js</div><span className="hidden text-xs text-slate-500 sm:block">JavaScript</span></div><div className="overflow-x-auto p-4 sm:p-6"><div className="min-w-[430px] font-mono text-xs leading-7 sm:text-sm"><CodeLine number="1" code={<><span className="text-violet-300">import</span> {'{ generateToken }'} <span className="text-violet-300">from</span> <span className="text-emerald-300">'./tokens'</span></>} /><CodeLine number="2" code="" /><CodeLine number="3" code={<><span className="text-violet-300">export function</span> <span className="text-sky-300">authenticate</span>(user) {'{'}</>} /><CodeLine number="4" alert code={<><span className="text-violet-300">  const</span> token = <span className="text-sky-300">generateToken</span>(user)</>} /><CodeLine number="5" code={<><span className="text-violet-300">  return</span> {'{ token, user }'}</>} /><CodeLine number="6" code="}" /></div></div><div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/8 bg-[#09101f] px-4 py-3 text-xs text-slate-500 sm:px-5"><span className="flex items-center gap-1.5 text-emerald-300"><Check size={14} /> Changes saved</span><span>Ln 4, Col 9</span><span className="hidden sm:inline">Spaces: 2</span></div></div>
            <motion.aside className="bg-[#0d1426] p-4 sm:p-5" initial={reduceMotion ? false : { opacity: 0, x: 18 }} animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 18 }} transition={{ duration: 0.42, ease: 'easeOut' }}><div className="flex items-center justify-between"><div className="flex items-center gap-2 text-sm font-medium text-white"><span className="rounded-lg bg-violet-300/10 p-1.5 text-violet-300"><Bot size={16} /></span> AI Analysis</div><AnalysisStatus complete={analysisComplete} /></div><AnimatePresence mode="wait">{analysisComplete ? <DetectedAnalysis key="detected" reduceMotion={reduceMotion} /> : <AnalyzingState key="analyzing" reduceMotion={reduceMotion} />}</AnimatePresence></motion.aside>
          </div>
        </div>
      </div>
    </section>
  )
}

function AnalysisStatus({ complete }) {
  return <span className={`flex items-center gap-1.5 text-xs ${complete ? 'text-emerald-300' : 'text-violet-200'}`}><span className={`size-1.5 rounded-full ${complete ? 'bg-emerald-300' : 'bg-violet-300'}`} />{complete ? 'Ready' : 'Analyzing code...'}</span>
}

function AnalyzingState({ reduceMotion }) {
  return <motion.div className="mt-5 rounded-xl border border-violet-300/12 bg-violet-300/[0.045] p-4" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduceMotion ? undefined : { opacity: 0 }} transition={{ duration: 0.2 }}><div className="flex items-center gap-3"><span className={`size-2 rounded-full bg-violet-300 ${reduceMotion ? '' : 'animate-pulse'}`} /><div><p className="text-sm font-medium text-violet-100">Reviewing authentication flow</p><p className="mt-1 text-xs leading-5 text-slate-500">Checking data returned from the session.</p></div></div><div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/6"><div className="h-full w-2/3 rounded-full bg-violet-300/80" /></div></motion.div>
}

function DetectedAnalysis({ reduceMotion }) {
  return <motion.div initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, ease: 'easeOut' }}><div className="mt-5 rounded-xl border border-amber-300/15 bg-amber-300/[0.06] p-4"><div className="flex gap-2 text-sm font-medium text-amber-100"><ShieldAlert size={17} className="mt-0.5 shrink-0 text-amber-300" /> Potential security issue detected</div><p className="mt-3 text-sm leading-6 text-slate-400">Authentication flow may expose sensitive information.</p><div className="mt-4 border-t border-amber-100/10 pt-3 text-xs leading-5 text-slate-500">Return only the data the session needs, and keep the user object server-side.</div></div><button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-violet-300 px-4 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-violet-200 focus-visible:bg-violet-200" type="button"><Sparkles size={16} /> Fix with AI <ChevronRight size={16} /></button><div className="mt-4 flex items-center gap-2 text-xs text-slate-500"><AlertTriangle size={14} className="text-amber-300" /> Review before applying changes</div></motion.div>
}

function CodeLine({ number, code, alert = false }) {
  return <div className={`grid grid-cols-[2rem_1fr] rounded px-2 ${alert ? 'border-l-2 border-amber-300/80 bg-amber-300/[0.07]' : ''}`}><span className="select-none text-slate-600">{number}</span><code className="whitespace-pre text-slate-300">{code}</code></div>
}

export default ProductPreview
