# Anggas — Full-Stack & Systems Engineer Portfolio

Ultra-lightweight **Obsidian Architectural Grid** portfolio (inspired by Linear, Vercel Geist, and design-engineering craft) engineered with Next.js static export, zero WebGL overhead, interactive SVG project telemetry previews, and a keyboard-first `Ctrl+K` Command Palette.

## Featured Systems

1. **PulseGuard** — Go 1.27 + Next.js API Uptime Monitor & Dial-Time Anti-SSRF Sentinel
2. **DocAudit** — Python FastAPI + Hybrid RAG (RRF) UU PDP Indonesian Contract & SOP Auditor
3. **ZeroUpload** — Rust WebAssembly (`wasm-pack`) 100% Client-Side KTP Watermark, Pixel Redaction & PDF Studio
4. **GitBrief** — AI GitHub Repository & PR Risk Intelligence (`https://gitbriefs.vercel.app/`)

## Local Development

```bash
npm install
npm run dev
# Open http://localhost:3003
```

## Production Build (GitHub Pages Static Export)

```bash
npm run typecheck
npm run build
```

Production builds automatically set `basePath: "/portofolio"` and `assetPrefix: "/portofolio/"` for `https://anggasspm.github.io/portofolio/`, while `npm run dev` serves directly at `http://localhost:3003`.
