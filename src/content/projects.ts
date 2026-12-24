import type { CapabilityId } from './capabilities'
import type { Localized } from './types'

export type ProjectVisualKind = 'agent' | 'mcp' | 'payments' | 'invoice'

export type Project = {
  id: string
  title: Localized
  tagline: Localized
  summary: Localized
  bullets: Localized[]
  stack: string[]
  /** Shown as buttons in the details dialog; the first one is the primary button. */
  links?: { kind: 'demo' | 'live' | 'code' | 'backend' | 'frontend'; href: string }[]
  visual: ProjectVisualKind
  /** Which "What I build" capabilities this project demonstrates (used as filters). */
  capabilities: CapabilityId[]
}

export const projects: Project[] = [
  {
    id: 'demand-to-procurement',
    visual: 'agent',
    capabilities: ['agents', 'rag-voice', 'fullstack'],
    title: { en: 'Demand-to-Procurement Multi-Agent System', de: 'Multi-Agent-System: vom Bedarf zur Bestellung' },
    tagline: { en: 'Live demo · multi-agent · own agent harness', de: 'Live-Demo · Multi-Agent · eigenes Agent-Harness' },
    summary: {
      en: 'Three AI agents take a warehouse from "what is running low?" to draft purchase orders checked against the company policy — and a person approves each one.',
      de: 'Drei KI-Agenten führen ein Lager von „Was wird knapp?“ bis zu Bestellentwürfen, die gegen die Einkaufsrichtlinie geprüft sind — und ein Mensch gibt jede einzelne frei.',
    },
    bullets: [
      {
        en: 'Orchestrator, planner and reviewer agents: the orchestrator chats with the user; a fixed workflow runs the planner (drafts the orders) and the reviewer (checks each draft against the policy PDF, with page citations).',
        de: 'Orchestrator-, Planer- und Prüf-Agent: der Orchestrator chattet mit dem Nutzer; ein fester Workflow startet den Planer (erstellt die Bestellentwürfe) und den Prüfer (prüft jeden Entwurf gegen die Richtlinien-PDF, mit Seitenangabe).',
      },
      {
        en: 'Own agent harness, no framework: tool calling, agent loop, memory, per-agent permissions, one token budget shared by all agents, and a trace of every step across agents.',
        de: 'Eigenes Agent-Harness ohne Framework: Tool-Aufrufe, Agent-Loop, Gedächtnis, Berechtigungen pro Agent, ein gemeinsames Token-Budget für alle Agenten und ein Trace jedes Schritts über alle Agenten.',
      },
      {
        en: 'Least privilege: only the planner can create orders; the chat agent and the reviewer can only read. Forecasts, order quantities and approval limits are calculated in code, never by the LLM.',
        de: 'Minimale Rechte: nur der Planer kann Bestellungen anlegen; Chat-Agent und Prüfer können nur lesen. Forecasts, Bestellmengen und Freigabegrenzen werden im Code berechnet, nie vom LLM.',
      },
      {
        en: 'Only a person approves an order — on an approval page with a role check (staff, warehouse manager, operations director), never through chat.',
        de: 'Nur ein Mensch gibt eine Bestellung frei — auf einer Freigabeseite mit Rollenprüfung (Mitarbeiter, Lagerleitung, Betriebsleitung), nie über den Chat.',
      },
    ],
    stack: ['Python', 'FastAPI', 'Own agent harness', 'OpenAI', 'Supabase', 'pgvector', 'React', 'Render', 'Vercel'],
    links: [
      { kind: 'live', href: 'https://procure-ai.varunthaker.de' },
      { kind: 'backend', href: 'https://github.com/varunthaker/ai-assist-inventory-mgmt' },
      { kind: 'frontend', href: 'https://github.com/varunthaker/ai-chat-ui' },
    ],
  },
  {
    id: 'mcp-rbac',
    visual: 'mcp',
    capabilities: ['mcp', 'agents'],
    title: { en: 'MCP Server with Role-Based Access', de: 'MCP-Server mit rollenbasiertem Zugriff' },
    tagline: { en: 'Production · B2B SaaS', de: 'Produktiv · B2B-SaaS' },
    summary: {
      en: 'Lets customers use a B2B SaaS platform directly from Claude, Copilot and Gemini — through an MCP server that only allows what the user’s role permits.',
      de: 'Kunden nutzen eine B2B-SaaS-Plattform direkt aus Claude, Copilot und Gemini — über einen MCP-Server, der nur erlaubt, was die Rolle des Nutzers zulässt.',
    },
    bullets: [
      {
        en: 'Python MCP server in front of the platform’s Go API, exposing its data and actions as tools for AI assistants.',
        de: 'Python-MCP-Server vor der Go-API der Plattform, der deren Daten und Aktionen als Tools für KI-Assistenten bereitstellt.',
      },
      {
        en: 'OAuth sign-in: the assistant acts as the signed-in user, never with a shared key.',
        de: 'Anmeldung per OAuth: der Assistent handelt als der angemeldete Nutzer, nie mit einem gemeinsamen Schlüssel.',
      },
      {
        en: 'Four roles (Viewer, Contributor, Manager, Admin): every tool call is checked against the role, so a Viewer can read but not change anything.',
        de: 'Vier Rollen (Viewer, Contributor, Manager, Admin): jeder Tool-Aufruf wird gegen die Rolle geprüft — ein Viewer kann lesen, aber nichts ändern.',
      },
    ],
    stack: ['Python', 'MCP', 'OAuth 2.1', 'Go', 'RBAC'],
  },
  {
    id: 'rechnung',
    visual: 'invoice',
    capabilities: ['fullstack'],
    title: { en: 'Rechnung — Invoicing App', de: 'Rechnung — Rechnungs-App' },
    tagline: { en: 'In use by two businesses', de: 'Im Einsatz bei zwei Betrieben' },
    summary: {
      en: 'A German invoicing web app for small businesses, in daily use by two of them: customers, services and invoices, issued as e-invoices.',
      de: 'Eine Web-App für Rechnungen für kleine Betriebe, täglich im Einsatz bei zweien davon: Kunden, Leistungen und Rechnungen, ausgestellt als E-Rechnung.',
    },
    bullets: [
      {
        en: 'E-invoices built in: every finalised invoice is archived as a PDF/A-3 with embedded ZUGFeRD XML (EN 16931).',
        de: 'E-Rechnung inklusive: jede finalisierte Rechnung wird als PDF/A-3 mit eingebettetem ZUGFeRD-XML (EN 16931) archiviert.',
      },
      {
        en: 'Invoice rules enforced in Postgres: finalised invoices are locked and corrected via Storno, gap-free numbering per company with configurable formats.',
        de: 'Rechnungsregeln in Postgres durchgesetzt: finalisierte Rechnungen sind gesperrt und werden per Storno korrigiert, lückenlose Nummern pro Firma mit konfigurierbarem Format.',
      },
      {
        en: 'Multi-tenant security with row-level security; admin area for approving accounts.',
        de: 'Mandantenfähige Sicherheit mit Row-Level-Security; Admin-Bereich zur Freischaltung von Konten.',
      },
      {
        en: 'Print or share invoices by e-mail, and download a whole year as one ZIP for the tax advisor.',
        de: 'Rechnungen drucken oder per E-Mail teilen und ein ganzes Jahr als ZIP für den Steuerberater herunterladen.',
      },
    ],
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL RLS', 'ZUGFeRD', 'MUI', 'Vercel'],
    links: [
      { kind: 'live', href: 'https://rechnung.varunthaker.de/' },
      { kind: 'code', href: 'https://github.com/varunthaker/business-tool' },
    ],
  },
  {
    id: 'event-registration',
    visual: 'payments',
    capabilities: ['fullstack'],
    title: { en: 'Event Registration Platform', de: 'Event-Registrierungsplattform' },
    tagline: { en: 'Team lead · side project', de: 'Teamleitung · eigenes Projekt' },
    summary: {
      en: 'A platform where attendees browse event details and register online — with Stripe and PayPal payments.',
      de: 'Eine Plattform, auf der Teilnehmer Event-Details ansehen und sich online registrieren — mit Zahlung über Stripe und PayPal.',
    },
    bullets: [
      {
        en: 'Led a small team from idea to launch.',
        de: 'Leitung eines kleinen Teams von der Idee bis zum Launch.',
      },
      {
        en: 'Stripe and PayPal checkout integrated into the registration flow.',
        de: 'Stripe- und PayPal-Checkout in den Registrierungsprozess integriert.',
      },
      {
        en: 'React frontend, Python backend, Supabase for data and auth; deployed on Vercel and Render with a custom domain.',
        de: 'React-Frontend, Python-Backend, Supabase für Daten und Auth; Deployment auf Vercel und Render mit eigener Domain.',
      },
    ],
    stack: ['React', 'Python', 'Supabase', 'Stripe', 'PayPal', 'Vercel'],
  },
]
