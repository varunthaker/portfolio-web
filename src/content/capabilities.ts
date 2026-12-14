import type { Localized } from './types'

export type CapabilityId = 'fullstack' | 'agents' | 'mcp' | 'rag-voice'

export type Capability = {
  id: CapabilityId
  title: Localized
  body: Localized
  tags: string[]
}

export const capabilities: Capability[] = [
  {
    id: 'fullstack',
    title: { en: 'Full-stack web apps', de: 'Full-Stack-Webanwendungen' },
    body: {
      en: 'Production apps from schema to screen: TypeScript/React frontends, Python and Go APIs, PostgreSQL, auth and payments, deployed with Docker and Kubernetes.',
      de: 'Produktive Apps vom Schema bis zum Screen: TypeScript/React-Frontends, Python- und Go-APIs, PostgreSQL, Auth und Payments, deployt mit Docker und Kubernetes.',
    },
    tags: ['TypeScript', 'React', 'Python', 'Go', 'PostgreSQL'],
  },
  {
    id: 'agents',
    title: { en: 'AI agents & multi-agent systems', de: 'AI-Agents & Multi-Agent-Systeme' },
    body: {
      en: 'Agents that understand business context and act through tools — an orchestrator delegating to specialist agents, each with only the tools it needs, calculations in code and a human approving the actions that matter. Plus model selection and evaluation per agent.',
      de: 'Agents, die Geschäftskontext verstehen und über Tools handeln — ein Orchestrator, der an spezialisierte Agents delegiert, jeder nur mit den Tools, die er braucht, Berechnungen im Code und ein Mensch, der wichtige Aktionen freigibt. Dazu Modellwahl und Evaluation pro Agent.',
    },
    tags: ['Agno', 'LangChain', 'OpenAI', 'Anthropic', 'Gemini', 'Langfuse'],
  },
  {
    id: 'mcp',
    title: { en: 'MCP servers with role-based access', de: 'MCP-Server mit rollenbasiertem Zugriff' },
    body: {
      en: 'Model Context Protocol servers that let users work with a product from Claude, Copilot or Gemini — signed in via OAuth, with every tool call checked against the user’s role.',
      de: 'Model-Context-Protocol-Server, über die Nutzer ein Produkt aus Claude, Copilot oder Gemini heraus verwenden — angemeldet per OAuth, jeder Tool-Aufruf gegen die Rolle des Nutzers geprüft.',
    },
    tags: ['MCP', 'OAuth 2.1', 'RBAC', 'Tool calling'],
  },
  {
    id: 'rag-voice',
    title: { en: 'RAG & voice', de: 'RAG & Voice' },
    body: {
      en: 'Answers grounded in your documents: chunking, embeddings, vector search with citations — and voice interfaces on top.',
      de: 'Antworten auf Basis eigener Dokumente: Chunking, Embeddings, Vektorsuche mit Quellenangaben — und Sprachschnittstellen darüber.',
    },
    tags: ['pgvector', 'Embeddings', 'Speech-to-Text', 'TTS'],
  },
]
