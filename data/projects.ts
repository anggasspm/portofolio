export type ProjectId = 'pulseguard' | 'docaudit' | 'zeroupload' | 'gitbrief';

export interface ProjectItem {
  id: ProjectId;
  index: string;
  title: string;
  role: string;
  year: string;
  matteBg: string;
  summary: string;
  problem: string;
  decisions: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pulseguard',
    index: '01',
    title: 'PulseGuard',
    role: 'Backend & Systems — Go, Next.js',
    year: '2026',
    matteBg: '#1D2025',
    summary:
      'High-concurrency API uptime monitor and TLS expiry tracker built with Go worker pools and dial-time anti-SSRF protection.',
    problem:
      'Naive uptime checkers are vulnerable to DNS rebinding and SSRF attacks targeting internal cloud metadata IPs, while many monitoring stacks force heavy container setups locally.',
    decisions: [
      'Intercepted TCP connections inside a custom net.Dialer Control hook to verify every resolved IPv4/IPv6 address against private, loopback, and link-local CIDR ranges before packets leave.',
      'Structured checks around a bounded Go goroutine pool with per-request context timeouts and jittered scheduling to prevent thundering herds.',
      'Abstracted persistence behind a dual-driver repository: pure-Go SQLite (WAL mode) for instant zero-Docker local development and PostgreSQL for production.',
      'Built a fast Next.js telemetry interface tracking latency sparklines, status history strips, TLS certificate countdowns, and HMAC-signed webhook alerts.',
    ],
    stack: ['Go 1.27', 'Next.js', 'TypeScript', 'SQLite (WAL)', 'PostgreSQL', 'HMAC'],
    repoUrl: 'https://github.com/anggasspm',
  },
  {
    id: 'docaudit',
    index: '02',
    title: 'DocAudit',
    role: 'Applied AI & Privacy — FastAPI, Hybrid RAG',
    year: '2026',
    matteBg: '#D8D4C9',
    summary:
      'Indonesian contract and SOP risk auditor featuring deterministic pre-storage PII redaction (UU PDP), Hybrid RAG retrieval, and 24-hour auto-TTL.',
    problem:
      'Uploading contracts containing NIK, phone numbers, and bank account details to generic AI chat interfaces creates direct compliance and confidentiality exposure under Indonesia’s UU PDP.',
    decisions: [
      'Engineered a deterministic PII redaction pass that masks NIK, NPWP, email addresses, phone numbers, and bank accounts before chunking, storage, or LLM invocation.',
      'Combined lexical BM25 scoring with dense vector search via Reciprocal Rank Fusion (RRF) so exact clause citations and conceptual risk queries resolve cleanly.',
      'Enforced an automatic 24-hour document TTL alongside one-click permanent purge across both vector chunks and document metadata.',
      'Designed a dual-pane audit desk with streaming SSE answers and click-to-highlight citation scrolling synchronized to individual contract clauses.',
    ],
    stack: ['Python', 'FastAPI', 'Hybrid RAG (RRF)', 'pgvector / SQLite', 'Next.js', 'SSE'],
    repoUrl: 'https://github.com/anggasspm',
  },
  {
    id: 'zeroupload',
    index: '03',
    title: 'ZeroUpload',
    role: 'Local-First Engine — Rust, WebAssembly',
    year: '2026',
    matteBg: '#E1DFD8',
    summary:
      '100% browser-local privacy studio powered by Rust WebAssembly in Web Workers for KTP watermarking, irreversible pixel redaction, EXIF stripping, and local PDF operations.',
    problem:
      'People routinely upload identity documents and sensitive PDFs to ad-supported web utilities that transmit files to third-party servers with opaque retention policies.',
    decisions: [
      'Compiled a dedicated Rust core crate via wasm-pack to run heavy image manipulation, diagonal anti-misuse KTP watermarking, and EXIF stripping inside dedicated Web Workers.',
      'Implemented irreversible pixel redaction by directly overwriting raw RGBA image buffers before re-encoding, leaving zero recoverable layers or metadata.',
      'Locked outbound traffic with a strict Content-Security-Policy (connect-src none) so zero-upload behavior can be verified directly in browser DevTools.',
      'Built a tactile Swiss-utility interface with live before/after inspection and browser-side PDF merge and split.',
    ],
    stack: ['Rust', 'WebAssembly', 'Web Workers', 'Next.js', 'TypeScript', 'Strict CSP'],
    repoUrl: 'https://github.com/anggasspm',
  },
  {
    id: 'gitbrief',
    index: '04',
    title: 'GitBrief',
    role: 'Full-Stack & AI — TypeScript, GitHub API',
    year: 'Live',
    matteBg: '#191B20',
    summary:
      'Automated GitHub repository architecture mapper and pull-request risk analyzer built to shorten code review and onboarding time.',
    problem:
      'Engineers lose hours navigating unfamiliar repository structures and hunting subtle blast-radius regressions buried inside large pull requests.',
    decisions: [
      'Built a GitHub ingestion pipeline that summarizes repository trees, key dependency boundaries, and commit diffs into structured review briefs.',
      'Added pull-request risk scoring to highlight configuration changes, sensitive file touches, and potential contract drift.',
      'Shipped to production on Vercel with fast streaming outputs and shareable architecture summaries.',
    ],
    stack: ['TypeScript', 'Next.js', 'GitHub API', 'LLM Pipelines', 'Vercel'],
    repoUrl: 'https://github.com/anggasspm',
    liveUrl: 'https://gitbriefs.vercel.app/',
  },
];
