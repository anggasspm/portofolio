# Anggas — Engineering Portfolio

Personal portfolio of **I Gusti Bagus Anggas Putra Maheswara** (`https://anggasspm.github.io/portofolio/`), featuring a real-time **Interstellar "Gargantua" Black Hole** rendered via custom Schwarzschild null-geodesic GLSL raymarching in **Three.js**.

## Featured Systems

1. **PulseGuard** — Concurrent Go API uptime monitoring, p50/p95/p99 latency telemetry, and dial-time anti-SSRF protection.
2. **DocAudit** — FastAPI + Hybrid RAG (`pgvector` RRF) contract & SOP analyzer with UU PDP pre-storage PII redaction and 24h auto-TTL.
3. **ZeroUpload** — 100% client-side Rust WebAssembly studio for KTP watermarking, irreversible pixel redaction, EXIF-free image compression, and local PDF operations.
4. **GitBrief** — AI-powered GitHub repository and pull request risk intelligence (`https://gitbriefs.vercel.app/`).

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3003/portofolio`.

## Production Static Export (GitHub Pages)

```bash
npm run typecheck
npm run build
```

Pushing to `main` automatically deploys `./out` via `.github/workflows/deploy.yml`.
