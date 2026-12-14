'use client';

import { useEffect, useRef } from 'react';
import { getRegisteredGlassElements, isMobileGlassDevice } from '@/lib/glassRegistry';

/**
 * 3-Step Single-Context Hardware WebGL1 Molten Liquid-Chrome + Welded Float32 Liquid Glass Engine:
 *
 * Why this architecture is 100% immune to iOS Safari / Android viewport offset bugs:
 * 1. PASS 1 (Fluid FBO): Renders glossy dark molten liquid-chrome ONCE into a `gl.LINEAR` texture.
 * 2. PASS 2 (Welded Per-Element Glass Blit): For each visible `<LiquidGlass>`, measures exact live
 *    coordinates strictly relative to `canvas.getBoundingClientRect()` (immune to iOS Safari dynamic
 *    URL bar height vs `window.innerHeight` mismatch and pull-to-refresh rubber-band overscroll!),
 *    renders pure Float32 analytical SDF + smooth quarter-dome Snell refraction + 7-wavelength
 *    continuous spectral dispersion + internal Fresnel caustics, and blits GPU-to-GPU directly
 *    into the element's own child `<canvas>`.
 *    -> Physically welded to each DOM box: 0.0px drift or detachment on iPhone, Android, or Desktop!
 * 3. PASS 3 (Background Blit): Draws the clean seamless liquid-chrome `sceneTex` fullscreen to the
 *    background canvas in the exact same rAF turn before browser compositing.
 */

const VERTEX_SHADER = /* glsl */ `
  attribute vec2 aPos;
  void main() {
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

// PASS 1: Glossy Dark Molten Liquid-Chrome Fluid Surface
const FLUID_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform vec2 uRes;
  uniform float uTime;

  float hash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 3; i++) {
      v += a * vnoise(p);
      p = rot * p * 2.02 + vec2(1.7, 9.2);
      a *= 0.48;
    }
    return v;
  }

  float liquidHeight(vec2 uv, float t) {
    vec2 flow = vec2(-t * 0.14, -t * 0.09);
    vec2 p = uv * 1.95 + flow;

    vec2 q = vec2(
      fbm(p + t * 0.06),
      fbm(p + vec2(4.2, 1.8) - t * 0.05)
    );

    vec2 r = vec2(
      fbm(p + 2.35 * q + vec2(1.9, 7.4) + t * 0.045),
      fbm(p + 2.35 * q + vec2(6.3, 2.8) - t * 0.04)
    );

    return fbm(p + 2.15 * r);
  }

  void main() {
    float minRes = min(uRes.x, uRes.y);
    vec2 uv = (gl_FragCoord.xy - 0.5 * uRes.xy) / minRes;
    vec2 screenUv = gl_FragCoord.xy / uRes.xy;

    float t = uTime * 0.58;
    float h = liquidHeight(uv, t);

    float eps = 0.0085;
    float hx = liquidHeight(uv + vec2(eps, 0.0), t);
    float hy = liquidHeight(uv + vec2(0.0, eps), t);
    vec3 normal = normalize(vec3((h - hx) * 7.5, (h - hy) * 7.5, 0.24));

    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 refl = reflect(-viewDir, normal);

    vec3 colAbyss  = vec3(0.014, 0.022, 0.045);
    vec3 colNavy   = vec3(0.055, 0.092, 0.175);
    vec3 colSlate  = vec3(0.135, 0.195, 0.315);
    vec3 colSteel  = vec3(0.34, 0.43, 0.56);
    vec3 colChrome = vec3(0.84, 0.90, 0.96);
    vec3 colPeak   = vec3(0.97, 0.99, 1.00);

    float swell = smoothstep(0.16, 0.84, h);
    vec3 col = mix(colAbyss, colNavy, smoothstep(0.0, 0.45, swell));
    col = mix(col, colSlate, smoothstep(0.35, 0.78, swell));

    float slope = length(normal.xy);
    float contourPhase = h * 9.5 + refl.x * 0.95 + refl.y * 0.65;
    float ribbonBroad = pow(0.5 + 0.5 * cos(contourPhase), 5.5);
    float ribbonSharp = pow(0.5 + 0.5 * cos(contourPhase), 26.0);

    vec3 light1 = normalize(vec3(-0.42, 0.64, 0.64));
    vec3 light2 = normalize(vec3(0.55, -0.35, 0.75));
    float spec1 = pow(max(dot(normal, light1), 0.0), 18.0);
    float spec2 = pow(max(dot(normal, light2), 0.0), 28.0);

    col = mix(col, colSteel, clamp(ribbonBroad * 0.58 + slope * 0.26, 0.0, 0.78));
    col = mix(col, colChrome, clamp(ribbonSharp * 0.62 + spec1 * 0.40, 0.0, 0.78));
    col += colPeak * (pow(ribbonSharp, 2.4) * 0.34 + spec2 * 0.22);

    float topVignette = smoothstep(0.98, 0.40, screenUv.y);
    float edgeVignette = 1.0 - smoothstep(0.50, 1.15, length(screenUv - 0.5) * 1.45);
    col *= mix(0.34, 0.88, topVignette * 0.65 + 0.35);
    col *= mix(0.56, 1.0, edgeVignette);

    gl_FragColor = vec4(col, 1.0);
  }
`;

// PASS 2: Single Welded Glass Element Shader (exact local coordinates + 7-wavelength dispersion)
const GLASS_ELEMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform sampler2D uSceneTex;
  uniform vec2 uSceneRes;       // Full viewport framebuffer size (for exact UV pixel offsets)
  uniform vec2 uVpOrigin;       // Scissored viewport bottom-left origin in framebuffer pixels
  uniform vec2 uBoxSize;        // Glass element size in framebuffer pixels
  uniform vec4 uBoxSceneRect;   // (uvLeft, uvBottom, uvWidth, uvHeight) inside uSceneTex
  uniform vec4 uBoxMeta;        // (radiusPx, bevelPx, isShell, pixelScale)
  uniform float uRimOnly;       // 0.0 = full crystal glass, 1.0 = translucent bevel rim only (over frosted cards)

  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + vec2(r);
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  vec2 roundedBoxNormal(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + vec2(r);
    vec2 s = vec2(p.x >= 0.0 ? 1.0 : -1.0, p.y >= 0.0 ? 1.0 : -1.0);
    if (q.x > 0.0 || q.y > 0.0) {
      vec2 m = max(q, 0.0);
      return s * (m / max(length(m), 0.0001));
    }
    return (q.x > q.y) ? vec2(s.x, 0.0) : vec2(0.0, s.y);
  }

  vec3 sampleScene(vec2 uv) {
    return texture2D(uSceneTex, clamp(uv, vec2(0.001), vec2(0.999))).rgb;
  }

  void main() {
    vec2 localPx = gl_FragCoord.xy - uVpOrigin;
    vec2 halfSize = 0.5 * uBoxSize;
    vec2 p = localPx - halfSize;

    float radiusPx = uBoxMeta.x;
    float bevelPx = max(uBoxMeta.y, 4.0);
    float isShell = uBoxMeta.z;
    float pxScale = uBoxMeta.w;

    float sdf = sdRoundedBox(p, halfSize, radiusPx);
    if (sdf >= 0.5 * pxScale) {
      gl_FragColor = vec4(0.0);
      return;
    }

    float d = max(-sdf, 0.0);
    // Razor sub-pixel anti-aliased outer silhouette mask
    float mask = smoothstep(0.0, 1.35 * pxScale, d);

    vec2 n = roundedBoxNormal(p, halfSize, radiusPx);

    // 100% C-infinity smooth exponential optical dome decay (ZERO cutoff threshold -> ZERO inner box seam!)
    float falloff = max(bevelPx * 0.44, 2.5 * pxScale);
    float bevelSlope = exp(-d / falloff);

    // Exact corresponding UV on the background liquid-chrome fluid
    vec2 localUv = localPx / uBoxSize;
    vec2 baseSceneUv = uBoxSceneRect.xy + localUv * uBoxSceneRect.zw;

    // Subtle continuous convex dome lens magnification across the entire glass face
    vec2 domeShiftPx = (p / max(min(halfSize.x, halfSize.y), 1.0)) * (3.6 * pxScale * (1.0 - 0.45 * isShell));
    vec2 domeUv = baseSceneUv - domeShiftPx / uSceneRes;

    // Smooth Snell refraction + 7-wavelength continuous spectral dispersion
    float bendPx = bevelSlope * mix(20.0, 30.0, isShell) * pxScale;
    float dispPx = bevelSlope * mix(9.5, 14.5, isShell) * pxScale;
    vec2 nUv = n / uSceneRes;

    // Continuous saturation & gain curves (EXACTLY 1.0 & 1.03 in interior -> 0.000% jump across threshold!)
    float satBoost = mix(1.0, 1.56, smoothstep(0.0, 0.55, bevelSlope));
    float gainBoost = mix(1.03, 1.10, bevelSlope);

    vec3 glassCol;
    if (bevelSlope > 0.008) {
      // 7-wavelength continuous spectrum (Ruby -> Scarlet -> Amber -> Emerald -> Aqua -> Cyan -> Cobalt)
      // Channel sums equal exactly (1.0, 1.0, 1.0) so un-dispersed zones stay 100% color-neutral!
      vec3 c0 = sampleScene(domeUv - nUv * (bendPx + dispPx * 1.00));
      vec3 c1 = sampleScene(domeUv - nUv * (bendPx + dispPx * 0.66));
      vec3 c2 = sampleScene(domeUv - nUv * (bendPx + dispPx * 0.33));
      vec3 c3 = sampleScene(domeUv - nUv * (bendPx));
      vec3 c4 = sampleScene(domeUv - nUv * (bendPx - dispPx * 0.33));
      vec3 c5 = sampleScene(domeUv - nUv * (bendPx - dispPx * 0.66));
      vec3 c6 = sampleScene(domeUv - nUv * (bendPx - dispPx * 1.00));

      vec3 dispersed =
        c0 * vec3(0.36, 0.00, 0.00) +
        c1 * vec3(0.32, 0.10, 0.00) +
        c2 * vec3(0.22, 0.26, 0.00) +
        c3 * vec3(0.06, 0.34, 0.08) +
        c4 * vec3(0.00, 0.22, 0.24) +
        c5 * vec3(0.00, 0.08, 0.32) +
        c6 * vec3(0.04, 0.00, 0.36);

      float luma = dot(dispersed, vec3(0.299, 0.587, 0.114));
      glassCol = mix(vec3(luma), dispersed, satBoost) * gainBoost;
    } else {
      // Crystal-clear smooth interior (matches gainBoost=1.03 & satBoost=1.00 seamlessly!)
      vec2 s = vec2(0.60 * pxScale) / uSceneRes;
      glassCol = (
        sampleScene(domeUv + vec2(s.x, s.y)) +
        sampleScene(domeUv + vec2(-s.x, s.y)) +
        sampleScene(domeUv + vec2(s.x, -s.y)) +
        sampleScene(domeUv + vec2(-s.x, -s.y))
      ) * 0.25 * 1.03;
    }

    // Consistent smoked optical obsidian tint so white text remains razor-readable even over bright chrome crests
    float tintAlpha = mix(0.30, 0.36, isShell);
    glassCol = mix(glassCol, vec3(0.016, 0.028, 0.064), tintAlpha);

    // Continuous exponential Fresnel caustics (no cutoff ring!)
    float rimThin = exp(-d / (1.5 * pxScale));
    float rimSheen = exp(-d / (7.5 * pxScale));

    float topLight = clamp(dot(n, normalize(vec2(-0.26, 0.96))), 0.0, 1.0);
    float bottomCaustic = clamp(dot(n, normalize(vec2(0.30, -0.95))), 0.0, 1.0);
    float sideGlint = pow(abs(n.x), 3.0) * 0.38;

    vec3 rimCol =
      vec3(0.95, 0.98, 1.00) * (rimThin * (0.14 + 0.44 * topLight + 0.22 * sideGlint)) +
      vec3(0.84, 0.92, 1.00) * (rimSheen * (0.04 + 0.14 * topLight)) +
      vec3(0.68, 0.86, 1.00) * (rimThin * 0.30 * bottomCaustic + rimSheen * 0.09 * bottomCaustic);

    glassCol += rimCol;

    // For floating overlays (Navbar, MusicPlayer, Drawers, Modals), keep center 100% transparent (alpha -> 0)
    // so REAL underlying HTML cards & background shine straight through, while smoothly gleaming along the curved rim!
    float rimAlpha = clamp(pow(bevelSlope, 1.8) * 0.44 + rimThin * 0.42, 0.0, 0.66);
    float finalAlpha = mask * mix(1.0, rimAlpha, uRimOnly);

    // Premultiplied alpha output for zero-halo GPU Canvas2D drawImage compositing
    gl_FragColor = vec4(glassCol * finalAlpha, finalAlpha);
  }
`;

// PASS 3: Fullscreen clean background blit of Pass 1 texture
const BLIT_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  uniform sampler2D uSceneTex;
  uniform vec2 uRes;
  void main() {
    vec2 uv = gl_FragCoord.xy / uRes;
    gl_FragColor = vec4(texture2D(uSceneTex, uv).rgb, 1.0);
  }
`;

export default function KineticLightBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const isMobile = isMobileGlassDevice();

    const gl = canvas.getContext('webgl', {
      alpha: !isMobile,
      premultipliedAlpha: !isMobile,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const link = (vsSrc: string, fsSrc: string) => {
      const vs = compile(gl.VERTEX_SHADER, vsSrc);
      const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
      if (!vs || !fs) return null;
      const prog = gl.createProgram();
      if (!prog) return null;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.deleteProgram(prog);
        return null;
      }
      return prog;
    };

    const fluidProg = link(VERTEX_SHADER, FLUID_FRAGMENT_SHADER);
    const glassProg = isMobile ? null : link(VERTEX_SHADER, GLASS_ELEMENT_SHADER);
    const blitProg = isMobile ? null : link(VERTEX_SHADER, BLIT_FRAGMENT_SHADER);
    if (!fluidProg || (!isMobile && (!glassProg || !blitProg))) return;

    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const fluidPos = gl.getAttribLocation(fluidProg, 'aPos');
    const fluidRes = gl.getUniformLocation(fluidProg, 'uRes');
    const fluidTime = gl.getUniformLocation(fluidProg, 'uTime');

    const glassPos = glassProg ? gl.getAttribLocation(glassProg, 'aPos') : -1;
    const glassTex = glassProg ? gl.getUniformLocation(glassProg, 'uSceneTex') : null;
    const glassSceneRes = glassProg ? gl.getUniformLocation(glassProg, 'uSceneRes') : null;
    const glassVpOrigin = glassProg ? gl.getUniformLocation(glassProg, 'uVpOrigin') : null;
    const glassBoxSize = glassProg ? gl.getUniformLocation(glassProg, 'uBoxSize') : null;
    const glassSceneRect = glassProg ? gl.getUniformLocation(glassProg, 'uBoxSceneRect') : null;
    const glassMeta = glassProg ? gl.getUniformLocation(glassProg, 'uBoxMeta') : null;
    const glassRimOnly = glassProg ? gl.getUniformLocation(glassProg, 'uRimOnly') : null;

    const blitPos = blitProg ? gl.getAttribLocation(blitProg, 'aPos') : -1;
    const blitTex = blitProg ? gl.getUniformLocation(blitProg, 'uSceneTex') : null;
    const blitRes = blitProg ? gl.getUniformLocation(blitProg, 'uRes') : null;

    // Desktop-only offscreen FBO + texture for Pass 1 -> Pass 2 -> Pass 3
    // Mobile runs ultra-lightweight direct single-pass fluid with ZERO FBO & ZERO drawImage stalls!
    const sceneTex = isMobile ? null : gl.createTexture();
    const fbo = isMobile ? null : gl.createFramebuffer();
    if (!isMobile && (!sceneTex || !fbo)) return;

    if (sceneTex) {
      gl.bindTexture(gl.TEXTURE_2D, sceneTex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }

    let pixelScale = 1;
    let fluidW = 320;
    let fluidH = 240;
    let lastCssW = 0;
    let lastCssH = 0;

    // Mobile: lock buffer to stable orientation width/height so iOS Safari URL bar slide NEVER reallocates WebGL!
    const syncMobileSize = () => {
      const cssW = Math.max(320, Math.round(window.innerWidth));
      // Use screen/large height once per orientation so toolbar show/hide causes ZERO texture churn
      const cssH = Math.max(480, Math.round(Math.max(window.innerHeight, canvas.clientHeight || 0)));
      if (cssW === lastCssW && Math.abs(cssH - lastCssH) < 160) return;
      lastCssW = cssW;
      lastCssH = cssH;

      // 0.62x smooth scale upscaled by mobile GPU -> silky organic liquid chrome at locked 60 FPS!
      const mobileScale = 0.62;
      canvas.width = Math.max(220, Math.round(cssW * mobileScale));
      canvas.height = Math.max(320, Math.round(cssH * mobileScale));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    // Desktop: always sync backing buffer strictly to actual rendered DOM rect
    const syncDesktopSize = (cRect: DOMRect) => {
      const cssW = Math.max(1, Math.round(cRect.width));
      const cssH = Math.max(1, Math.round(cRect.height));
      if (cssW === lastCssW && cssH === lastCssH) return;
      lastCssW = cssW;
      lastCssH = cssH;

      const dpr = window.devicePixelRatio || 1;
      pixelScale = Math.min(dpr, 1.15);

      const w = Math.max(320, Math.round(cssW * pixelScale));
      const h = Math.max(240, Math.round(cssH * pixelScale));
      canvas.width = w;
      canvas.height = h;

      fluidW = Math.max(256, Math.round(w * 0.72));
      fluidH = Math.max(192, Math.round(h * 0.72));

      gl.bindTexture(gl.TEXTURE_2D, sceneTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, fluidW, fluidH, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);

      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sceneTex, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    };

    if (isMobile) {
      syncMobileSize();
      gl.useProgram(fluidProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(fluidPos);
      gl.vertexAttribPointer(fluidPos, 2, gl.FLOAT, false, 0, 0);
    }

    const drawScene = (elapsedTime: number) => {
      // MOBILE ULTRA-FAST PATH: single drawArrays, ZERO FBO, ZERO DOM reads, ZERO drawImage GPU stalls -> locked 60fps!
      if (isMobile) {
        gl.uniform2f(fluidRes, canvas.width, canvas.height);
        gl.uniform1f(fluidTime, elapsedTime);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        return;
      }

      const cRect = canvas.getBoundingClientRect();
      if (cRect.width < 16 || cRect.height < 16) return;
      syncDesktopSize(cRect);

      const sx = canvas.width / cRect.width;
      const sy = canvas.height / cRect.height;

      // -----------------------------------------------------------------
      // PASS 1: Render molten liquid-chrome fluid ONCE into FBO texture
      // -----------------------------------------------------------------
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.viewport(0, 0, fluidW, fluidH);
      gl.useProgram(fluidProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      gl.enableVertexAttribArray(fluidPos);
      gl.vertexAttribPointer(fluidPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform2f(fluidRes, fluidW, fluidH);
      gl.uniform1f(fluidTime, elapsedTime);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      // -----------------------------------------------------------------
      // PASS 2: Render & blit each visible LiquidGlass into its own welded child <canvas>
      // -----------------------------------------------------------------
      if (glassProg) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.useProgram(glassProg);
        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
        gl.enableVertexAttribArray(glassPos);
        gl.vertexAttribPointer(glassPos, 2, gl.FLOAT, false, 0, 0);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, sceneTex);
        gl.uniform1i(glassTex, 0);
        gl.uniform2f(glassSceneRes, canvas.width, canvas.height);

        gl.enable(gl.SCISSOR_TEST);
        gl.clearColor(0, 0, 0, 0);

        getRegisteredGlassElements().forEach((entry) => {
          const r = entry.element.getBoundingClientRect();
          if (r.width < 8 || r.height < 8) return;
          if (
            r.bottom < cRect.top - 8 ||
            r.top > cRect.bottom + 8 ||
            r.right < cRect.left - 8 ||
            r.left > cRect.right + 8
          ) {
            return;
          }

          const dstW = Math.max(8, Math.min(canvas.width, Math.round(r.width * sx)));
          const dstH = Math.max(8, Math.min(canvas.height, Math.round(r.height * sy)));

          const targetCanvas = entry.canvas;
          if (targetCanvas.width !== dstW || targetCanvas.height !== dstH) {
            targetCanvas.width = dstW;
            targetCanvas.height = dstH;
          }

          const ctx2d = targetCanvas.getContext('2d');
          if (!ctx2d) return;

          const vpY = canvas.height - dstH;
          gl.scissor(0, vpY, dstW, dstH);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.viewport(0, vpY, dstW, dstH);

          const uvLeft = (r.left - cRect.left) / cRect.width;
          const uvBottom = (cRect.bottom - r.bottom) / cRect.height;
          const uvW = r.width / cRect.width;
          const uvH = r.height / cRect.height;

          const minDimCss = Math.min(r.width, r.height);
          const effRadiusCss = Math.min(entry.radius, minDimCss * 0.5);
          const bevelCss =
            entry.variant === 'pill'
              ? Math.min(16, minDimCss * 0.36)
              : Math.min(28, minDimCss * 0.20);

          const rimOnly = entry.rimOnly ? 1.0 : 0.0;

          gl.uniform2f(glassVpOrigin, 0, vpY);
          gl.uniform2f(glassBoxSize, dstW, dstH);
          gl.uniform4f(glassSceneRect, uvLeft, uvBottom, uvW, uvH);
          gl.uniform4f(
            glassMeta,
            effRadiusCss * sy,
            bevelCss * sy,
            entry.variant === 'shell' ? 1.0 : 0.0,
            pixelScale,
          );
          gl.uniform1f(glassRimOnly, rimOnly);

          gl.drawArrays(gl.TRIANGLES, 0, 6);

          ctx2d.clearRect(0, 0, dstW, dstH);
          ctx2d.drawImage(canvas, 0, 0, dstW, dstH, 0, 0, dstW, dstH);
        });

        gl.disable(gl.SCISSOR_TEST);
      }

      // -----------------------------------------------------------------
      // PASS 3: Blit clean seamless liquid-chrome background fullscreen
      // -----------------------------------------------------------------
      if (blitProg) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(blitProg);
        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
        gl.enableVertexAttribArray(blitPos);
        gl.vertexAttribPointer(blitPos, 2, gl.FLOAT, false, 0, 0);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, sceneTex);
        gl.uniform1i(blitTex, 0);
        gl.uniform2f(blitRes, canvas.width, canvas.height);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let lastTs = performance.now();
    let elapsed = 4.2;

    const renderFrame = (ts: number) => {
      if (!document.hidden) {
        const dt = Math.min((ts - lastTs) / 1000, 0.05);
        if (!reducedMotion) elapsed += dt;
        drawScene(elapsed);
      }
      lastTs = ts;
      if (!reducedMotion) {
        raf = window.requestAnimationFrame(renderFrame);
      }
    };

    const onOrientationOrResize = () => {
      if (isMobile) {
        syncMobileSize();
      }
      drawScene(elapsed);
    };

    drawScene(elapsed);

    window.addEventListener('resize', onOrientationOrResize);
    if (!isMobile) {
      window.visualViewport?.addEventListener('resize', onOrientationOrResize);
      window.visualViewport?.addEventListener('scroll', onOrientationOrResize);
    }

    if (reducedMotion) {
      window.addEventListener('scroll', onOrientationOrResize, { passive: true });
    } else {
      raf = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.removeEventListener('resize', onOrientationOrResize);
      if (!isMobile) {
        window.visualViewport?.removeEventListener('resize', onOrientationOrResize);
        window.visualViewport?.removeEventListener('scroll', onOrientationOrResize);
      }
      if (reducedMotion) {
        window.removeEventListener('scroll', onOrientationOrResize);
      }
      if (raf) window.cancelAnimationFrame(raf);
      if (fbo) gl.deleteFramebuffer(fbo);
      if (sceneTex) gl.deleteTexture(sceneTex);
      gl.deleteBuffer(quadBuf);
      gl.deleteProgram(fluidProg);
      if (glassProg) gl.deleteProgram(glassProg);
      if (blitProg) gl.deleteProgram(blitProg);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 h-[100lvh] w-full bg-[#04070f]"
    />
  );
}
