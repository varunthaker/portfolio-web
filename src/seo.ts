import type { Lang } from './content/types'

/** Public origin, used for canonical, hreflang, Open Graph and the sitemap. www.varunthaker.de redirects here. */
export const SITE_URL: string = (import.meta.env.VITE_SITE_URL ?? 'https://varunthaker.de').replace(/\/$/, '')

export type SeoEntry = { title: string; description: string; ogImage: string; locale: string }

export const seo: Record<Lang, SeoEntry> = {
  en: {
    title: 'Varun Thaker — Full-Stack & AI Engineer',
    description:
      'Full-stack engineer (TypeScript/React, Python, Go) building production web apps and the AI agents inside them — MCP servers, RAG and LLM evaluation.',
    ogImage: '/og-en.png',
    locale: 'en_US',
  },
  de: {
    title: 'Varun Thaker — Full-Stack- & AI-Engineer',
    description:
      'Full-Stack-Engineer (TypeScript/React, Python, Go): produktive Webanwendungen und die AI-Agents darin — MCP-Server, RAG und LLM-Evaluation.',
    ogImage: '/og-de.png',
    locale: 'de_DE',
  },
}
