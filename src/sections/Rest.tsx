import { useState } from 'react'
import { Code2, Brain, Monitor, Server, Database, Wrench, Mail, Phone, Github, Linkedin, Copy, Award } from 'lucide-react'
import { skills, experience, education, certs, research, uses, EMAIL, PHONE, GITHUB, LINKEDIN } from '../data/content'
import { Section, Ext, Resume } from '../components/ui'
const icons = [Code2, Brain, Monitor, Server, Database, Wrench]
export const Skills = ({ skill, pick }: { skill: string; pick: (s: string) => void }) => <Section id="skills" title="Skills">
  <p className="muted">Select a highlighted skill to see the projects that use it.</p>
  <div className="grid">{skills.map(([group, items], i) => { const Icon = icons[i]; return <div className="card" key={group}>
    <h3><Icon size={18} /> {group}</h3>
    <div className="row">{items.map(s => uses(s).length
      ? <button className="btn small" key={s} aria-pressed={skill === s} onClick={() => pick(s)}>{s}</button>
      : <span className="chip" key={s}>{s}</span>)}</div>
  </div> })}</div>
</Section>
export const Experience = () => <Section id="experience" title="Experience">
  <ol className="timeline">{experience.map(e => <li key={e.org}><time>{e.when}</time><h3>{e.role}</h3><strong>{e.org}</strong><ul>{e.points.map(p => <li key={p}>{p}</li>)}</ul></li>)}</ol>
</Section>
export const Education = () => <>
  <Section id="education" title="Education"><ol className="timeline">{education.map(([d, at, when, score]) => <li key={d}><time>{when}</time><h3>{d}</h3><p>{at} · <strong>{score}</strong></p></li>)}</ol></Section>
  <Section id="certifications" title="Certifications"><div className="grid">{certs.map(c => <div className="card" key={c.name}><Award size={20} /><p>{c.name}</p>{c.url && <Ext href={c.url}>View certificate</Ext>}</div>)}</div></Section>
  <Section id="research" title="Research interests"><p className="muted">Areas I am exploring.</p><ul className="tags big">{research.map(r => <li key={r}>{r}</li>)}</ul></Section>
</>
export function Contact() {
  const [msg, setMsg] = useState('')
  const copy = () => navigator.clipboard.writeText(EMAIL).then(() => setMsg('Email copied'), () => setMsg(`Could not copy. Email: ${EMAIL}`))
  return <Section id="contact" title="Let’s build something meaningful.">
    <p>Have an interesting idea, technical challenge or opportunity? I’d love to connect and explore how we can create something impactful.</p>
    <p className="muted">Sabbella Bhavani Sankar Reddy (S B Sankar)</p>
    <div className="row">
      <a className="btn primary" href={`mailto:${EMAIL}`}><Mail size={16} />{EMAIL}</a>
      <button className="btn" onClick={copy}><Copy size={16} />Copy email</button>
      <a className="btn" href={`tel:${PHONE}`}><Phone size={16} />+91 7416111863</a>
      <Ext href={GITHUB}><Github size={16} />GitHub</Ext><Ext href={LINKEDIN}><Linkedin size={16} />LinkedIn</Ext><Resume />
    </div>
    <p role="status">{msg}</p>
  </Section>
}
