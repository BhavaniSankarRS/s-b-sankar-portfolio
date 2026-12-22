import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navbar, Hero, About } from './sections/Top'
import { Projects } from './sections/Projects'
import { Skills, Experience, Education, Contact } from './sections/Rest'
export default function App() {
  const [skill, setSkill] = useState('')
  if (location.pathname !== '/') return <main className="hero"><div><h1>Page not found</h1><a className="btn primary" href="/">Go to the portfolio</a></div></main>
  const pick = (s: string) => { setSkill(s === skill ? '' : s); if (s !== skill) document.getElementById('projects')?.scrollIntoView() }
  return <MotionConfig reducedMotion="user">
    <Navbar />
    <main><Hero /><About /><Projects skill={skill} clear={() => setSkill('')} /><Skills skill={skill} pick={pick} /><Experience /><Education /><Contact /></main>
    <footer>© {new Date().getFullYear()} S B Sankar</footer>
  </MotionConfig>
}
