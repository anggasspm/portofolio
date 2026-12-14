'use client';

import { useEffect, useRef } from 'react';

/**
 * Full-bleed glossy dark liquid-chrome / molten black-mercury surface
 * faithfully modeled on @alexander.tiler's reel (DgvtCc1t_Dc):
 * - Deep obsidian-navy troughs (#03050A -> #18243D)
 * - Broad glossy wet navy swells + crisp curving silver-white chrome contour ribbons (#DCE6F3 -> #FFFFFF)
 * - Slowed-down calm diagonal laminar drift (bottom-left -> upper-right) + organic eddies
 * - Single-pass 2D WebGL1 shader at 0.75x DPR (0% Three.js, ~100x lighter than raymarching -> locked 60 FPS)
 */

const VERTEX_SHADER = /* glsl */ `
  attribute vec2 aPos;
  void main() {
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform vec2 uRes;
  uniform float uTime;

  // Smooth gradient-free 2D value noise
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

  // 3-octave smooth fBM (fast for iGPU, silky organic fluid curls)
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

  // Domain-warped molten liquid heightfield with slow laminar diagonal drift (BL -> UR)
  float liquidHeight(vec2 uv, float t) {
    // Slow diagonal flow: bottom-left -> upper-right
    vec2 flow = vec2(-t * 0.14, -t * 0.09);
    vec2 p = uv * 1.95 + flow;

    vec2 q = vec2(
      fbm(p + vec2(0.0, 0.0) + t * 0.06),
      fbm(p + vec2(4.2, 1.8) - t * 0.05)
    );

    vec2 r = vec2(
      fbm(p + 2.35 * q + vec2(1.9, 7.4) + t * 0.045),
      fbm(p + 2.35 * q + vec2(6.3, 2.8) - t * 0.04)
    );

    return fbm(p + 2.15 * r);
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * uRes.xy) / min(uRes.x, uRes.y);
    vec2 screenUv = gl_FragCoord.xy / uRes.xy;

    // Slightly slower calm tempo ("movement diperlambat sedikit")
    float t = uTime * 0.58;

    float h = liquidHeight(uv, t);

    // Finite-difference normal for realistic glossy molten-chrome studio reflections
    float eps = 0.0085;
    float hx = liquidHeight(uv + vec2(eps, 0.0), t);
    float hy = liquidHeight(uv + vec2(0.0, eps), t);
    vec3 normal = normalize(vec3((h - hx) * 7.5, (h - hy) * 7.5, 0.24));

    vec3 viewDir = vec3(0.0, 0.0, 1.0);
    vec3 refl = reflect(-viewDir, normal);

    // Exact DgvtCc1t_Dc obsidian-navy -> steel-blue -> icy chrome color ramp
    vec3 colAbyss = vec3(0.014, 0.022, 0.045);   // #03060B
    vec3 colNavy  = vec3(0.055, 0.092, 0.175);   // #0E172D
    vec3 colSlate = vec3(0.135, 0.195, 0.315);   // #223250
    vec3 colSteel = vec3(0.34, 0.43, 0.56);      // #576E8F
    vec3 colChrome = vec3(0.84, 0.90, 0.96);     // #D6E6F5
    vec3 colPeak  = vec3(0.97, 0.99, 1.00);      // #F7FCFF

    // Broad glossy liquid-navy swells
    float swell = smoothstep(0.16, 0.84, h);
    vec3 col = mix(colAbyss, colNavy, smoothstep(0.0, 0.45, swell));
    col = mix(col, colSlate, smoothstep(0.35, 0.78, swell));

    // Curved chrome studio-light reflection bands (produces iconic swirling closed loops & figure-8 ribbons!)
    float slope = length(normal.xy);
    float contourPhase = h * 9.5 + refl.x * 0.95 + refl.y * 0.65;
    float ribbonBroad = pow(0.5 + 0.5 * cos(contourPhase), 5.5);
    float ribbonSharp = pow(0.5 + 0.5 * cos(contourPhase * 1.0), 26.0);

    // Secondary directional studio key-light reflection across wet wave crests
    vec3 light1 = normalize(vec3(-0.42, 0.64, 0.64));
    vec3 light2 = normalize(vec3(0.55, -0.35, 0.75));
    float spec1 = pow(max(dot(normal, light1), 0.0), 18.0);
    float spec2 = pow(max(dot(normal, light2), 0.0), 28.0);

    // Metallic sheen + crisp icy-silver contour filaments (calibrated luminance so foreground text stays legible)
    col = mix(col, colSteel, clamp(ribbonBroad * 0.58 + slope * 0.26, 0.0, 0.78));
    col = mix(col, colChrome, clamp(ribbonSharp * 0.62 + spec1 * 0.40, 0.0, 0.78));
    col += colPeak * (pow(ribbonSharp, 2.4) * 0.34 + spec2 * 0.22);

    // Subtle dark midnight vignette at top & edges so hero typography and glass rims pop cleanly
    float topVignette = smoothstep(0.98, 0.40, screenUv.y);
    float edgeVignette = 1.0 - smoothstep(0.50, 1.15, length(screenUv - 0.5) * 1.45);
    col *= mix(0.32, 0.86, topVignette * 0.65 + 0.35);
    col *= mix(0.54, 1.0, edgeVignette);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function KineticLightBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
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

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'uRes');
    const timeLoc = gl.getUniformLocation(program, 'uTime');

    const resize = () => {
      // 0.72x scale upscaled smoothly by GPU -> silky liquid metal at minimal iGPU load
      const scale = Math.min(window.devicePixelRatio || 1, 0.72);
      const w = Math.max(320, Math.floor(window.innerWidth * scale));
      const h = Math.max(240, Math.floor(window.innerHeight * scale));
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(resLoc, w, h);
    };

    resize();
    window.addEventListener('resize', resize);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let lastTs = performance.now();
    let elapsed = 4.2; // Start at an already expressive organic swirl frame

    const renderFrame = (ts: number) => {
      if (!document.hidden) {
        const dt = Math.min((ts - lastTs) / 1000, 0.05);
        elapsed += dt;
        gl.uniform1f(timeLoc, elapsed);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      lastTs = ts;
      if (!reducedMotion) {
        raf = window.requestAnimationFrame(renderFrame);
      }
    };

    // Draw initial frame immediately
    gl.uniform1f(timeLoc, elapsed);
    gl.drawArrays(gl.TRIANGLES, 0, 6);

    if (!reducedMotion) {
      raf = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (raf) window.cancelAnimationFrame(raf);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full bg-[#04070f]"
    />
  );
}
