'use client';

import { useEffect, useRef } from 'react';

/**
 * Pure Single-Pass 2D WebGL1 Molten Liquid-Chrome Surface (DgvtCc1t_Dc):
 * - Deep obsidian-navy troughs (#03060B -> #223250) + curving silver-white chrome contour ribbons
 * - Slowed-down calm diagonal drift (bottom-left -> upper-right)
 * - ZERO FBOs, ZERO Canvas2D drawImage stalls, ZERO DOM reads -> locked 60 FPS on iPhone, Android, & laptops
 * - Uses h-[100lvh] + orientation-stable buffer on mobile so iOS Safari URL-bar slide never reallocates WebGL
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
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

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

    const ua = navigator.userAgent || '';
    const isMobile = /Android|iPhone|iPad|iPod|Mobile|CriOS|FxiOS/i.test(ua);
    let lastCssW = 0;
    let lastCssH = 0;

    const resize = () => {
      const cssW = Math.max(320, Math.round(window.innerWidth));
      const cssH = Math.max(240, Math.round(Math.max(window.innerHeight, canvas.clientHeight || 0)));
      // On mobile, ignore small height jitter when Safari URL bar slides up/down (prevents scroll stutters)
      if (isMobile && cssW === lastCssW && Math.abs(cssH - lastCssH) < 160) return;
      if (!isMobile && cssW === lastCssW && cssH === lastCssH) return;
      lastCssW = cssW;
      lastCssH = cssH;

      const scale = isMobile ? 0.62 : Math.min(window.devicePixelRatio || 1, 0.78);
      const w = Math.max(220, Math.round(cssW * scale));
      const h = Math.max(180, Math.round(cssH * scale));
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
    let elapsed = 4.2;

    const draw = () => {
      gl.uniform1f(timeLoc, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const renderFrame = (ts: number) => {
      if (!document.hidden) {
        const dt = Math.min((ts - lastTs) / 1000, 0.05);
        elapsed += dt;
        draw();
      }
      lastTs = ts;
      raf = window.requestAnimationFrame(renderFrame);
    };

    draw();
    if (!reducedMotion) {
      raf = window.requestAnimationFrame(renderFrame);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (raf) window.cancelAnimationFrame(raf);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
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
