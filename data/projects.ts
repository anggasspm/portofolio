export type ProjectId = 'pulseguard' | 'docaudit' | 'zeroupload' | 'gitbrief';

export interface ProjectItem {
  id: ProjectId;
  index: string;
  title: string;
  slug: string;
  domain: string;
  statusLabel: string;
  statusTone: 'emerald' | 'accent';
  summary: string;
  problem: string;
  architecture: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pulseguard',
    index: '01',
    title: 'PulseGuard',
    slug: 'pulseguard.go',
    domain: 'API Telemetry & Anti-SSRF',
    statusLabel: '99.98% SLA',
    statusTone: 'emerald',
    summary:
      'High-concurrency API uptime monitor and TLS expiry sentinel built with Go worker pools and dial-time DNS rebinding protection.',
    problem:
      'Standard uptime checkers are vulnerable to SSRF and DNS rebinding against internal subnets, and often rely on bloated cloud runtimes.',
    architecture: [
      'Custom net.Dialer Control hook validates every resolved IPv4/IPv6 at TCP dial-time to block private/loopback/metadata CIDR ranges.',
      'Bounded Go goroutine worker pool with per-check timeout budgets, jittered scheduling, and zero-lock telemetry aggregation.',
      'Dual-storage repository pattern: pure-Go SQLite (WAL mode) for zero-Docker local runs and PostgreSQL for cloud deployment.',
      'Next.js real-time telemetry console tracking P95 latency sparklines, status history bars, and certificate expiration alerts.',
    ],
    metrics: [
      { label: 'SSRF Defense', value: 'Dial-Time' },
      { label: 'Concurrency', value: 'Go Pool' },
      { label: 'Runtime', value: '0 Docker' },
    ],
    stack: ['Go 1.27', 'Next.js', 'TypeScript', 'SQLite / Postgres', 'HMAC Webhooks'],
    repoUrl: 'https://github.com/anggasspm',
  },
  {
    id: 'docaudit',
    index: '02',
    title: 'DocAudit',
    slug: 'docaudit.py',
    domain: 'UU PDP Hybrid RAG Auditor',
    statusLabel: 'UU PDP Safe',
    statusTone: 'accent',
    summary:
      'Privacy-first Indonesian contract and SOP risk analyzer featuring pre-storage PII redaction, Hybrid RAG (BM25 + vector RRF), and 24h auto-TTL.',
    problem:
      'Uploading contracts containing NIK, phone numbers, and bank accounts to generic AI tools risks violating Indonesia UU PDP privacy mandates.',
    architecture: [
      'Deterministic PII redaction pipeline masks NIK, NPWP, email, phone, and account numbers BEFORE indexing or LLM prompt construction.',
      'Hybrid retrieval fuses lexical BM25 and dense embeddings via Reciprocal Rank Fusion (RRF) with clause-level citation spotlighting.',
      'Automatic 24-hour TTL purge plus instant cryptographic-style manual deletion across document chunks and metadata store.',
      'Streaming SSE audit desk with dual-pane synchronized document sheet, risk severity tags, and grounded Q&A verification.',
    ],
    metrics: [
      { label: 'PII Masking', value: 'Pre-Storage' },
      { label: 'Retention', value: '24h TTL' },
      { label: 'Retrieval', value: 'Hybrid RRF' },
    ],
    stack: ['Python', 'FastAPI', 'Hybrid RAG', 'pgvector / SQLite', 'Next.js SSE'],
    repoUrl: 'https://github.com/anggasspm',
  },
  {
    id: 'zeroupload',
    index: '03',
    title: 'ZeroUpload',
    slug: 'zeroupload.rs',
    domain: 'Rust WASM Local Studio',
    statusLabel: '0 B Sent',
    statusTone: 'emerald',
    summary:
      '100% browser-local privacy studio powered by Rust WebAssembly in Web Workers for KTP watermarking, irreversible pixel redaction, EXIF stripping, and PDF tools.',
    problem:
      'Users routinely upload sensitive ID cards and legal PDFs to ad-riddled online converters that silently retain copies on remote servers.',
    architecture: [
      'Compiled Rust crate (wasm-pack --release) executes pixel-level redaction, anti-misuse diagonal KTP watermarks, and EXIF stripping inside Web Workers.',
      'Strict Content-Security-Policy (connect-src none) guarantees zero outbound network requests — verifiable live in browser DevTools.',
      'Irreversible redaction overwrites raw RGBA pixel buffers directly before re-encoding, preventing metadata or layer recovery.',
      'Swiss-utility interface with tactile instrument controls, real-time before/after inspection, and instant local PDF merge/split.',
    ],
    metrics: [
      { label: 'Bytes Uploaded', value: '0 B' },
      { label: 'Core Engine', value: 'Rust WASM' },
      { label: 'Threading', value: 'Web Worker' },
    ],
    stack: ['Rust', 'WebAssembly', 'Web Workers', 'Next.js', 'Strict CSP'],
    repoUrl: 'https://github.com/anggasspm',
  },
  {
    id: 'gitbrief',
    index: '04',
    title: 'GitBrief',
    slug: 'gitbrief.ts',
    domain: 'AI Codebase Intelligence',
    statusLabel: 'Live Prod',
    statusTone: 'emerald',
    summary:
      'Automated GitHub repository architecture mapper and pull-request risk analyzer built to compress onboarding and review cycles.',
    problem:
      'Engineering teams lose hours reconstructing undocumented repository boundaries and hunting hidden blast-radius risks inside large pull requests.',
    architecture: [
      'GitHub REST/GraphQL ingestion pipeline parses repository trees, dependency manifests, and commit diffs into structured context windows.',
      'Risk-scoring engine surfaces breaking API modifications, sensitive config touches, and architectural drift inside PR reviews.',
      'Deployed live in production with fast streaming summaries and shareable repository architecture briefs.',
    ],
    metrics: [
      { label: 'Status', value: 'Live Prod' },
      { label: 'Analysis', value: 'Repo + PR' },
      { label: 'Output', value: 'Risk Score' },
    ],
    stack: ['TypeScript', 'Next.js', 'GitHub API', 'LLM Pipelines', 'Vercel'],
    repoUrl: 'https://github.com/anggasspm',
    liveUrl: 'https://gitbriefs.vercel.app/',
  },
];
