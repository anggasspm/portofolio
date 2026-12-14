export type ProjectId = 'pulseguard' | 'docaudit' | 'zeroupload' | 'gitbrief';

export interface ProjectSpec {
  key: string;
  value: string;
}

export interface ProjectItem {
  id: ProjectId;
  fig: string;
  title: string;
  subtitle: string;
  year: string;
  stamp: string;
  stampTilt: string;
  plateCode: string;
  plateCaption: string;
  imagePath?: string;
  summary: string;
  specs: ProjectSpec[];
  problem: string;
  decisions: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pulseguard',
    fig: 'FIG. 01',
    title: 'PulseGuard',
    subtitle: 'API Uptime Monitor & Dial-Time Anti-SSRF Sentinel',
    year: '2026',
    stamp: 'DIAL-TIME ANTI-SSRF',
    stampTilt: '-rotate-2',
    plateCode: 'PLATE 01A',
    plateCaption: 'Telemetry Console — P50/P95 Latency, 90-Day Uptime Bars & Webhook Log',
    imagePath: '/previews/pulseguard.jpg',
    summary:
      'High-concurrency API health monitoring and TLS expiry platform powered by bounded Go worker pools with TCP dial-time DNS rebinding protection.',
    specs: [
      { key: 'ENGINE', value: 'Go 1.27 · Bounded Worker Pool' },
      { key: 'SECURITY', value: 'net.Dialer IPv4/IPv6 CIDR Filter' },
      { key: 'STORAGE', value: 'SQLite WAL (Local) / PostgreSQL' },
      { key: 'DELIVERY', value: 'Zero-Docker · HMAC Webhooks' },
    ],
    problem:
      'Standard uptime checkers are vulnerable to SSRF and DNS rebinding attacks against internal subnets or cloud metadata IPs, and often force heavy container setups locally.',
    decisions: [
      'Hooked net.Dialer.Control to inspect every resolved IP at TCP dial-time, blocking private, loopback, and link-local CIDR blocks even under DNS rebinding.',
      'Structured polling through a bounded goroutine pool with per-check context timeouts and jittered intervals to eliminate worker starvation.',
      'Built a dual-storage repository layer: pure-Go SQLite (WAL mode) for instant laptop execution without Docker, and PostgreSQL for production.',
      'Delivered a Next.js telemetry interface visualizing 90-day uptime bars, P50/P95 latency lines, TLS expiry warnings, and signed alert logs.',
    ],
    stack: ['Go 1.27', 'Next.js', 'TypeScript', 'SQLite WAL', 'PostgreSQL', 'HMAC'],
    repoUrl: 'https://github.com/anggasspm',
  },
  {
    id: 'docaudit',
    fig: 'FIG. 02',
    title: 'DocAudit',
    subtitle: 'UU PDP Contract & SOP Risk Auditor with Hybrid RAG',
    year: '2026',
    stamp: 'UU PDP · 24H TTL',
    stampTilt: 'rotate-1',
    plateCode: 'PLATE 02A',
    plateCaption: 'Dual-Pane Audit Desk — Pre-Storage PII Redaction & Clause Citation Spotlight',
    imagePath: '/previews/docaudit.jpg',
    summary:
      'Privacy-first Indonesian legal contract and SOP analyzer that redacts sensitive PII before storage, retrieves clauses via Hybrid RAG (RRF), and purges files after 24 hours.',
    specs: [
      { key: 'BACKEND', value: 'Python · FastAPI + Streaming SSE' },
      { key: 'PRIVACY', value: 'Deterministic Pre-Storage PII Mask' },
      { key: 'RETRIEVAL', value: 'Hybrid BM25 + Vector (RRF)' },
      { key: 'RETENTION', value: '24h Auto-TTL + Instant Purge' },
    ],
    problem:
      'Pasting Indonesian employment or vendor contracts containing NIK, phone numbers, and bank accounts into generic AI tools creates direct UU PDP privacy exposure.',
    decisions: [
      'Implemented a deterministic redaction pass that replaces NIK, NPWP, phone, email, and bank account numbers BEFORE indexing or LLM prompt generation.',
      'Combined lexical BM25 matching with dense vector retrieval through Reciprocal Rank Fusion (RRF) so both exact pasal lookups and general risk questions stay grounded.',
      'Enforced automatic 24-hour expiration alongside one-click permanent purge across document chunks and metadata storage.',
      'Built a synchronized dual-pane Audit Desk where clicking any risk citation scrolls directly to and spotlights the exact clause on the document sheet.',
    ],
    stack: ['Python', 'FastAPI', 'Hybrid RAG', 'pgvector / SQLite', 'Next.js', 'SSE'],
    repoUrl: 'https://github.com/anggasspm',
  },
  {
    id: 'zeroupload',
    fig: 'FIG. 03',
    title: 'ZeroUpload',
    subtitle: '100% Browser-Local Rust WebAssembly Privacy & PDF Studio',
    year: '2026',
    stamp: '0 BYTES UPLOADED',
    stampTilt: '-rotate-1',
    plateCode: 'PLATE 03A',
    plateCaption: 'Local KTP Watermark Studio — Rust WASM Execution with Zero Outbound Network',
    imagePath: '/previews/zeroupload.jpg',
    summary:
      'Client-side document utility compiled from Rust to WebAssembly inside Web Workers for anti-misuse KTP watermarking, irreversible pixel redaction, EXIF removal, and local PDF tools.',
    specs: [
      { key: 'CORE', value: 'Rust 1.100 → wasm-pack (Release)' },
      { key: 'NETWORK', value: '0 B Sent · Strict CSP connect-src' },
      { key: 'THREADS', value: 'Non-Blocking Web Workers' },
      { key: 'MODULES', value: 'KTP Watermark · Redact · Compress · PDF' },
    ],
    problem:
      'Users routinely upload sensitive ID cards and legal PDFs to ad-laden web utilities that transmit personal documents to unknown third-party servers.',
    decisions: [
      'Compiled a dedicated Rust core crate to WebAssembly (~885 KB release binary) executing pixel-level transforms inside Web Workers to keep the UI locked at 60 FPS.',
      'Built irreversible pixel redaction that overwrites raw RGBA pixel buffers prior to re-encoding, eliminating metadata or undo-layer recovery.',
      'Enforced a strict Content-Security-Policy (connect-src none) allowing any user to verify zero network transmission live in DevTools.',
      'Designed tactile Swiss instrument controls with real-time angle/opacity sliders, presets, before/after comparison, and local PDF merge/split.',
    ],
    stack: ['Rust', 'WebAssembly', 'Web Workers', 'Next.js', 'TypeScript', 'Strict CSP'],
    repoUrl: 'https://github.com/anggasspm',
  },
  {
    id: 'gitbrief',
    fig: 'FIG. 04',
    title: 'GitBrief',
    subtitle: 'AI GitHub Repository Mapper & Pull-Request Risk Intelligence',
    year: 'LIVE',
    stamp: 'LIVE PRODUCTION',
    stampTilt: 'rotate-2',
    plateCode: 'PLATE 04A',
    plateCaption: 'PR Risk Workbench — Diff Blast-Radius Scoring & Automated Architecture Brief',
    summary:
      'Production web application that maps GitHub repository architecture and scores pull-request risk automatically to speed up onboarding and code review.',
    specs: [
      { key: 'STATUS', value: 'Live · gitbriefs.vercel.app' },
      { key: 'INGESTION', value: 'GitHub REST / Diff Context Parser' },
      { key: 'OUTPUT', value: 'Repo Architecture Map + PR Score' },
      { key: 'RUNTIME', value: 'TypeScript · Next.js · Vercel' },
    ],
    problem:
      'Engineering teams burn hours tracing undocumented repository structures and spotting hidden regressions buried inside multi-file pull requests.',
    decisions: [
      'Engineered a GitHub ingestion pipeline that structures repository trees, dependency manifests, and commit diffs into concise review briefs.',
      'Added pull-request risk scoring to highlight configuration changes, sensitive auth paths, and potential breaking API drift.',
      'Deployed live on Vercel with responsive streaming summaries and shareable architecture overviews.',
    ],
    stack: ['TypeScript', 'Next.js', 'GitHub API', 'LLM Pipelines', 'Vercel'],
    repoUrl: 'https://github.com/anggasspm',
    liveUrl: 'https://gitbriefs.vercel.app/',
  },
];
