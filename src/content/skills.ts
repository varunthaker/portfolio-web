import type { Localized } from './types'

export type SkillGroup = {
  group: Localized
  /** Shown prominently as chips. Keep to 3–4. */
  core: string[]
  /** Shown as one quiet line. */
  more: string[]
}

// Full-stack first — TypeScript, then Python, then Go — then AI.
export const skills: SkillGroup[] = [
  {
    group: { en: 'Frontend', de: 'Frontend' },
    core: ['TypeScript', 'React', 'Tailwind CSS'],
    more: ['JavaScript', 'Node.js', 'Redux', 'Zustand', 'Material UI', 'Fluent UI'],
  },
  {
    group: { en: 'Backend & Data', de: 'Backend & Daten' },
    core: ['Python', 'FastAPI', 'Go', 'PostgreSQL'],
    more: ['Gin', 'Django', 'MySQL', 'MongoDB', 'Supabase', 'Domain-Driven Design', 'REST APIs'],
  },
  {
    group: { en: 'AI & LLM', de: 'AI & LLM' },
    core: ['MCP', 'AI agents', 'RAG', 'LLM evaluation'],
    more: ['Tool calling', 'LangChain', 'Agno', 'Langfuse', 'OpenAI / Gemini / Anthropic APIs', 'pgvector'],
  },
  {
    group: { en: 'Cloud, DevOps & Auth', de: 'Cloud, DevOps & Auth' },
    core: ['Docker', 'Kubernetes', 'GCP', 'GitHub Actions'],
    more: ['Helm', 'Nginx', 'Vercel', 'Render', 'OAuth', 'JWT', 'Clerk', 'Supabase Auth'],
  },
]

export const dailyTools = ['Claude Code', 'Cursor', 'GitHub Copilot', 'Git', 'GitHub']

/** Spoken languages with level. */
export const languages: { name: Localized; level: string }[] = [
  { name: { en: 'English', de: 'Englisch' }, level: 'C1' },
  { name: { en: 'German', de: 'Deutsch' }, level: 'B2' },
]

/** Certifications (no issuer shown, by choice). */
export const certifications: Localized[] = [
  { en: 'Six Sigma Green Belt', de: 'Six Sigma Green Belt' },
  { en: 'ISO 9001 Internal Auditor', de: 'Interner Auditor ISO 9001' },
]
