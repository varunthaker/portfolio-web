import type { ProjectVisualKind } from '../../content/projects'

const MONO = 'JetBrains Mono, monospace'

/** Stylised, lightweight illustration per project (no screenshots needed). */
export function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  return (
    <svg viewBox="0 0 320 160" className="h-full w-full" aria-hidden="true">
      {kind === 'agent' && (
        <g>
          {/* orchestrator delegates to three specialist agents; only a human approves the order */}
          {[
            { x: 52, l: 'forecast' },
            { x: 132, l: 'planner' },
            { x: 212, l: 'review' },
          ].map((n) => (
            <g key={n.l}>
              <path d={`M132 40L${n.x} 92`} stroke="var(--cyan)" strokeOpacity="0.5" strokeWidth="1.5" className="anim-dash" />
              <rect x={n.x - 34} y="80" width="68" height="24" rx="6" fill="var(--bg-elev)" stroke="var(--cyan)" />
              <text x={n.x} y="96" textAnchor="middle" fontFamily={MONO} fontSize="10" fill="var(--fg)">{n.l}</text>
            </g>
          ))}
          <rect x="82" y="18" width="100" height="26" rx="13" fill="var(--bg-elev)" stroke="var(--violet)" strokeWidth="2" />
          <text x="132" y="35" textAnchor="middle" fontFamily={MONO} fontSize="11" fill="var(--fg)">orchestrator</text>
          <path d="M246 92h18" stroke="var(--border)" strokeWidth="1.5" />
          <circle cx="280" cy="92" r="15" fill="#22c55e" fillOpacity="0.15" stroke="#22c55e" strokeWidth="2" className="anim-pulse" />
          <path d="M273 92l5 5 9-10" stroke="#22c55e" strokeWidth="2.5" fill="none" />
          <text x="280" y="124" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="var(--muted)">human</text>
          <rect x="62" y="128" width="140" height="20" rx="5" fill="none" stroke="var(--border)" strokeDasharray="3 3" />
          <text x="132" y="142" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="var(--muted)">read · policy · write</text>
        </g>
      )}
      {kind === 'mcp' && (
        <g>
          {['Claude', 'Copilot', 'Gemini'].map((l, i) => {
            const y = 24 + i * 44
            return (
              <g key={l}>
                <path d={`M88 ${y}L132 68`} stroke="var(--cyan)" strokeOpacity="0.6" strokeWidth="1.5" className="anim-dash" />
                <rect x="14" y={y - 13} width="74" height="26" rx="6" fill="var(--bg-elev)" stroke="var(--cyan)" />
                <text x="51" y={y + 4} textAnchor="middle" fontFamily={MONO} fontSize="10" fill="var(--fg)">{l}</text>
              </g>
            )
          })}
          <circle cx="160" cy="68" r="28" fill="var(--bg-elev)" stroke="var(--violet)" strokeWidth="2.5" />
          <text x="160" y="73" textAnchor="middle" fontFamily={MONO} fontSize="13" fontWeight="600" fill="var(--fg)">MCP</text>
          <g transform="translate(182 42)" fill="none" stroke="#22c55e" strokeWidth="2">
            <rect x="-7" y="-1" width="14" height="10" rx="2" fill="#22c55e" fillOpacity="0.15" />
            <path d="M-4 -1v-3a4 4 0 0 1 8 0v3" />
          </g>
          <path d="M188 68H230" stroke="var(--violet)" strokeOpacity="0.6" strokeWidth="1.5" className="anim-dash" />
          <rect x="230" y="54" width="74" height="28" rx="6" fill="var(--bg-elev)" stroke="var(--violet)" />
          <text x="267" y="72" textAnchor="middle" fontFamily={MONO} fontSize="10" fill="var(--fg)">Go API</text>
          <text x="160" y="150" textAnchor="middle" fontFamily={MONO} fontSize="9" fill="var(--muted)">viewer · contributor · manager · admin</text>
        </g>
      )}
      {kind === 'payments' && (
        <g>
          <rect x="70" y="24" width="180" height="112" rx="12" fill="var(--bg-elev)" stroke="var(--border)" />
          <rect x="88" y="42" width="90" height="8" rx="4" fill="var(--muted)" opacity="0.6" />
          <rect x="88" y="58" width="140" height="6" rx="3" fill="var(--muted)" opacity="0.3" />
          <rect x="88" y="80" width="68" height="28" rx="8" fill="var(--violet)" opacity="0.9" />
          <text x="122" y="98" textAnchor="middle" fontFamily={MONO} fontSize="11" fill="#fff">Stripe</text>
          <rect x="164" y="80" width="68" height="28" rx="8" fill="none" stroke="var(--cyan)" />
          <text x="198" y="98" textAnchor="middle" fontFamily={MONO} fontSize="11" fill="var(--fg)">PayPal</text>
          <circle cx="250" cy="30" r="14" fill="#22c55e" className="anim-pulse" />
          <path d="M243 30l5 5 9-10" stroke="#fff" strokeWidth="2.5" fill="none" />
        </g>
      )}
      {kind === 'invoice' && (
        <g>
          <rect x="104" y="14" width="112" height="134" rx="8" fill="var(--bg-elev)" stroke="var(--amber)" />
          <text x="118" y="38" fontFamily={MONO} fontSize="11" fill="var(--amber)">RECHNUNG</text>
          <text x="118" y="54" fontFamily={MONO} fontSize="9" fill="var(--muted)">Nr. 2026-0042</text>
          {[70, 84, 98].map((y) => (
            <g key={y}>
              <rect x="118" y={y} width="50" height="5" rx="2.5" fill="var(--muted)" opacity="0.4" />
              <rect x="180" y={y} width="22" height="5" rx="2.5" fill="var(--muted)" opacity="0.4" />
            </g>
          ))}
          <path d="M118 114h84" stroke="var(--border)" />
          <text x="202" y="132" textAnchor="end" fontFamily={MONO} fontSize="11" fill="var(--fg)">€ 1.190,00</text>
          <g transform="translate(232 112) rotate(-12)">
            <rect x="-30" y="-12" width="60" height="24" rx="4" fill="none" stroke="var(--cyan)" strokeWidth="2" />
            <text y="4" textAnchor="middle" fontFamily={MONO} fontSize="10" fill="var(--cyan)">FINAL</text>
          </g>
        </g>
      )}
    </svg>
  )
}
