import { useTranslation } from 'react-i18next'
import { Section } from '../components/ui/Section'
import { certifications, dailyTools, languages, skills } from '../content/skills'
import { useLang } from '../hooks/useLang'

export function Skills() {
  const { t } = useTranslation()
  const { t: tl } = useLang()

  return (
    <Section id="skills" kicker={t('skills.kicker')} title={t('skills.heading')}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((g) => (
          <article key={g.group.en} className="flex flex-col rounded-2xl border border-border bg-card p-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-cyan">{tl(g.group)}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.core.map((item) => (
                <li key={item} className="rounded-lg border border-border bg-bg-elev px-3 py-1.5 text-sm font-medium">
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-auto pt-5 text-sm leading-relaxed text-muted">
              <span className="text-fg/70">{t('skills.also')}:</span> {g.more.join(' · ')}
            </p>
          </article>
        ))}
      </div>
      <div className="mt-8">
        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-amber">{t('skills.certs')}</h3>
        <ul className="mt-3 flex flex-wrap gap-3">
          {certifications.map((c) => (
            <li
              key={c.en}
              className="flex items-center gap-2.5 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-medium"
            >
              <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-amber" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="9" r="6" />
                <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
              </svg>
              {tl(c)}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8 grid gap-2 text-sm text-muted">
        <p>
          <span className="font-mono text-xs uppercase tracking-[0.18em]">{t('skills.languages')}</span>
          <span className="mx-2">—</span>
          {languages.map((l) => `${tl(l.name)} (${l.level})`).join(' · ')}
        </p>
        <p>
          <span className="font-mono text-xs uppercase tracking-[0.18em]">{t('skills.tools')}</span>
          <span className="mx-2">—</span>
          {dailyTools.join(' · ')}
        </p>
      </div>
    </Section>
  )
}
