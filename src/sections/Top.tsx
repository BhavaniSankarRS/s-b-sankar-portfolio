import { useEffect, useState } from 'react'
import { Menu, X, Sun, Moon, Github, Linkedin } from 'lucide-react'
import { Resume, Ext, Section } from '../components/ui'
import { GITHUB, LINKEDIN } from '../data/content'
const links = ['Home', 'About', 'Projects', 'Skills', 'Experience', 'Education', 'Contact']
export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [theme, setTheme] = useState(() => { try { return localStorage.getItem('theme') || 'dark' } catch { return 'dark' } })
  useEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem('theme', theme) } catch {} }, [theme])
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' })
    links.forEach(l => { const el = document.getElementById(l.toLowerCase()); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])
  return <header onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
    <a className="logo" href="#home">S B SANKAR</a>
    <nav id="nav" className={open ? 'open' : ''}>
      {links.map(l => <a key={l} href={`#${l.toLowerCase()}`} aria-current={active === l.toLowerCase() || undefined} onClick={() => setOpen(false)}>{l}</a>)}
      <Resume />
    </nav>
    <button className="icon" aria-label="Switch theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
    <button className="icon burger" aria-label="Menu" aria-controls="nav" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={18} /> : <Menu size={18} />}</button>
  </header>
}
export const Hero = () => <div id="home" className="hero">
  <div>
    <h1>Sabbella Bhavani Sankar Reddy</h1>
    <p className="mono">AI Engineer · Software Developer · Research Enthusiast</p>
    <p className="headline">Building intelligent systems. Engineering meaningful solutions.</p>
    <p className="muted">I’m a Computer Science Engineer specialising in Artificial Intelligence and Machine Learning, passionate about developing intelligent applications, exploring emerging technologies and turning complex ideas into practical software solutions.</p>
    <div className="row">
      <a className="btn primary" href="#projects">View my work</a><Resume />
      <Ext href={GITHUB}><Github size={16} />GitHub</Ext><Ext href={LINKEDIN}><Linkedin size={16} />LinkedIn</Ext>
      <a className="btn" href="#contact">Contact me</a>
    </div>
  </div>
  <figure><img src="/profile.jpg" alt="Portrait of S B Sankar in a navy patterned shirt" width="260" height="340" /></figure>
</div>
const facts = [['Name', 'S B Sankar'], ['Degree', 'B.Tech CSE (AI & ML)'], ['Institution', 'SRM Institute of Science and Technology'], ['Graduation', '2027'], ['CGPA', '8.88'], ['Location', 'Tamil Nadu, India'], ['Interests', 'AI/ML, GenAI and Software Engineering']]
export const About = () => <Section id="about" title="About me"><div className="two">
  <div>
    <p>I’m Sabbella Bhavani Sankar Reddy, a Computer Science Engineering student specialising in AI and Machine Learning at SRM Institute of Science and Technology. I build intelligent systems and engineer the software that brings them to life.</p>
    <p>I enjoy the complete development lifecycle: understanding a problem, experimenting with models, building APIs, integrating databases and developing usable applications.</p>
    <p>Through academic projects, technical activities and practical experience, I have explored machine learning pipelines, local LLM deployment, computer vision and research-oriented experimentation.</p>
  </div>
  <dl className="card">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
</div></Section>
