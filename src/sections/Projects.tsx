import { Fragment, useState } from 'react'
import { Github, ArrowRight, X } from 'lucide-react'
import { projects, uses } from '../data/content'
import { Section, Ext } from '../components/ui'
const results: [string, number, number, string][] = [['GPU memory (MB)', 2559.79, 1492.55, 'about 41% lower'], ['Training time (s)', 2408.1, 1779.66, 'about 26% faster']]
const Chart = () => <div className="chart">
  {results.map(([label, a, b, note]) => <div key={label}><p>{label}: {note}</p>
    {([['FP32', a], ['AMP', b]] as const).map(([k, v]) => <div className="bar" key={k}><span>{k}</span><i style={{ width: `${v / a * 55}%` }} /><span>{v}</span></div>)}
  </div>)}
  <small>Accuracy: 94.86% for both. Reported experimental results, not a general guarantee.</small>
</div>
export function Projects({ skill, clear }: { skill: string; clear: () => void }) {
  const [cat, setCat] = useState('All')
  const match = skill ? uses(skill) : projects
  const shown = match.filter(p => cat === 'All' || p.cats.includes(cat))
  return <Section id="projects" title="Projects">
    <div className="row" role="group" aria-label="Filter by category">
      {['All', 'AI', 'Research', 'Software', 'Web'].map(c => <button className="btn" key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>)}
      {skill && <button className="btn primary" onClick={clear}>Using {skill}<X size={14} /></button>}
    </div>
    <div className="grid">
      {shown.map(p => <article className={`card ${projects.indexOf(p) < 2 ? 'wide' : ''}`} key={p.title}>
        <div className="flow" aria-label={`Workflow: ${p.flow.join(', ')}`}>{p.flow.map((s, i) => <Fragment key={s}>{i > 0 && <ArrowRight size={14} />}<span>{s}</span></Fragment>)}</div>
        <h3>{p.title}</h3><p className="muted">{p.desc}</p>
        {p.title.startsWith('Empirical') && <Chart />}
        <ul className="tags">{p.stack.map(s => <li key={s}>{s}</li>)}</ul>
        <details><summary>Case details</summary><ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul></details>
        {p.repo ? <Ext href={p.repo}><Github size={16} />View code</Ext> : <small>Public repository link coming soon</small>}
      </article>)}
    </div>
    {!shown.length && <p role="status">No listed project matches this selection. Choose “All” or clear the skill.</p>}
  </Section>
}
