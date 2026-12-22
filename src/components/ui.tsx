import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { FileText } from 'lucide-react'
import { RESUME } from '../data/content'
export const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <motion.section id={id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.05 }}>
    <h2>{title}</h2>{children}
  </motion.section>
)
export const Resume = () =>
  <a className="btn" href={RESUME} target="_blank" rel="noreferrer"><FileText size={16} />Resume</a>
export const Ext = ({ href, children, cls = 'btn' }: { href: string; children: ReactNode; cls?: string }) =>
  <a className={cls} href={href} target="_blank" rel="noreferrer">{children}</a>
