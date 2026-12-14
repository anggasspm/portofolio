'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interstellar "Gargantua" Black Hole rendered in Three.js via real-time
 * Schwarzschild null-geodesic gravitational lensing raymarching.
 *
 * Physics & IMAX/DNGR visual fidelity:
 * - Exact Schwarzschild null geodesic curvature: a = -1.5 * h^2 * p / |p|^5 (r_s = 1.0)
 * - Pitch-black spherical event horizon capture shadow (r <= r_s)
 * - Upper + lower gravitationally lensed arches from the far side of the accretion disk
 * - Secondary lensed Einstein photon ring wrapping the shadow edge (r ~ 1.5 r_s)
 * - Seam-free polar FBM incandescent plasma filaments with Keplerian differential shear
 * - Subtle Interstellar-calibrated relativistic Doppler beaming (warm white-gold left, rich amber right)
 * - Gravitationally lensed deep-space starfield, warm IMAX halation, and ACES filmic tone mapping
 */

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  uniform vec2 uResolution;
  uniform float uPhase;
  uniform float uRealTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  uniform vec2 uCenterShift;
  uniform float uZoom;

  varying vec2 vUv;

  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float hash13(vec3 p3) {
    p3 = fract(p3 * 0.1031);
    p3 += dot(p3, p3.zyx + 31.32);
    return fract((p3.x + p3.y) * p3.z);
  }

  float noise3D(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);

    float n000 = hash13(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash13(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash13(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash13(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash13(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash13(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash13(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash13(i + vec3(1.0, 1.0, 1.0));

    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);

    float nxy0 = mix(nx00, nx10, f.y);
    float nxy1 = mix(nx01, nx11, f.y);

    return mix(nxy0, nxy1, f.z);
  }

  float fbm3D(vec3 p) {
    float val = 0.0;
    float amp = 0.52;
    for (int i = 0; i < 4; i++) {
      val += amp * noise3D(p);
      p = p * 2.07 + vec3(13.7, 7.1, 19.3);
      amp *= 0.5;
    }
    return val;
  }

  mat2 rot2D(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  // Interstellar Kip Thorne / IMAX incandescent blackbody color ramp
  vec3 interstellarPalette(float temp) {
    vec3 deepEmber = vec3(0.24, 0.055, 0.014);
    vec3 burntAmber = vec3(0.86, 0.36, 0.085);
    vec3 gargantuaGold = vec3(1.0, 0.74, 0.38);
    vec3 whiteHot = vec3(1.0, 0.97, 0.90);

    vec3 c = mix(deepEmber, burntAmber, smoothstep(0.0, 0.34, temp));
    c = mix(c, gargantuaGold, smoothstep(0.30, 0.68, temp));
    c = mix(c, whiteHot, smoothstep(0.66, 1.12, temp));
    return c;
  }

  // Gravitationally lensed deep-space starfield & faint galactic dust
  vec3 sampleStarfield(vec3 dir) {
    vec3 d = normalize(dir);
    vec3 col = vec3(0.007, 0.009, 0.015);

    // Subtle cosmic dust plane
    float band = exp(-abs(d.y * 2.6 + d.x * 0.42) * 3.6);
    float dust = noise3D(d * 5.0 + vec3(2.1, -1.3, 0.7));
    col += vec3(0.024, 0.019, 0.017) * band * smoothstep(0.32, 0.85, dust);

    // Primary sharp star layer
    vec3 p1 = d * 160.0;
    vec3 cell1 = floor(p1);
    vec3 f1 = fract(p1) - 0.5;
    float rnd1 = hash13(cell1);
    if (rnd1 > 0.964) {
      vec3 jitter = vec3(
        hash13(cell1 + 11.3),
        hash13(cell1 + 27.9),
        hash13(cell1 + 43.1)
      ) - 0.5;
      float dist = length(f1 - jitter * 0.55);
      float star = smoothstep(0.15, 0.01, dist);
      float twinkle = 0.80 + 0.20 * sin(uRealTime * 1.4 + rnd1 * 180.0);
      vec3 starTint = mix(vec3(1.0, 0.88, 0.74), vec3(0.84, 0.91, 1.0), fract(rnd1 * 37.7));
      col += starTint * star * star * twinkle * 1.15;
    }

    // Secondary distant faint stars
    vec3 p2 = d * 300.0;
    vec3 cell2 = floor(p2);
    vec3 f2 = fract(p2) - 0.5;
    float rnd2 = hash13(cell2 + 91.7);
    if (rnd2 > 0.976) {
      float dist = length(f2);
      float star = smoothstep(0.17, 0.02, dist);
      col += vec3(0.95, 0.92, 0.88) * star * 0.42;
    }

    return col;
  }

  // Evaluates high-detail striated Interstellar accretion disk at equatorial crossing (y = 0)
  vec4 sampleAccretionDisk(vec3 p, vec3 rayDir) {
    float r = length(p.xz);
    float innerR = 2.32;
    float outerR = 11.4;

    if (r < innerR || r > outerR) {
      return vec4(0.0);
    }

    float radialNorm = clamp((r - innerR) / (outerR - innerR), 0.0, 1.0);

    // Crisp inner ISCO edge and soft cinematic outer falloff
    float innerEdge = smoothstep(innerR, innerR + 0.30, r);
    float outerEdge = pow(1.0 - smoothstep(outerR * 0.38, outerR, r), 1.35);
    float radialMask = innerEdge * outerEdge;

    // Keplerian differential shear: inner orbits spin much faster than outer plasma
    float omega = 0.92 / pow(max(r, 1.0), 1.32);
    float spinAngle = uPhase * omega + 2.7 / pow(max(r, 1.15), 0.58);

    // Co-rotating spiral coordinates (100% seam-free, no atan seam)
    vec2 rotXZ = rot2D(spinAngle) * p.xz;
    vec2 rotXZ2 = rot2D(spinAngle * 0.55 - r * 0.24) * p.xz;

    // Interstellar's iconic finely grooved incandescent concentric plasma tracks
    float coarseWarp = fbm3D(vec3(rotXZ * 0.42, r * 0.32));
    float fineRings = 0.52 + 0.48 * sin(r * 7.2 - uPhase * 0.35 + coarseWarp * 4.8);
    float secondaryRings = 0.55 + 0.45 * sin(r * 14.5 + coarseWarp * 2.6);
    float filaments = fbm3D(vec3(rotXZ * 0.62, r * 1.15 - uPhase * 0.08));
    float streaks = fbm3D(vec3(rotXZ2 * 1.45, r * 2.1));

    float ringPattern = mix(0.28, 1.42, fineRings * 0.72 + secondaryRings * 0.28);
    float filamentMask = smoothstep(0.16, 0.86, filaments * 0.65 + streaks * 0.45);

    // Clamped grazing optical thickness for shallow Interstellar camera angles
    float grazingBoost = clamp(0.26 / (abs(rayDir.y) + 0.16), 0.72, 1.95);

    float density = radialMask * ringPattern * filamentMask;
    float alpha = clamp(density * grazingBoost * 0.72, 0.0, 0.94);

    // Intense incandescent inner ISCO core fading to warm amber outer skirts
    float innerHeat = exp(-(r - innerR) * 0.54);

    // Relativistic Doppler beaming matched to orbital direction:
    // Left side (x < 0) moves toward camera (+z) -> brighter white-gold; right side recedes -> richer amber
    vec3 tangentVel = normalize(vec3(p.z, 0.0, -p.x));
    float approaching = -dot(normalize(rayDir), tangentVel);
    float beaming = clamp(1.0 + 0.42 * approaching * (0.48 + 0.52 * innerHeat), 0.58, 1.66);

    float temp = clamp(
      innerHeat * 0.92 +
      (1.0 - radialNorm) * 0.22 +
      filaments * 0.34 +
      0.20 * approaching,
      0.0,
      1.28
    );

    vec3 color = interstellarPalette(temp) * beaming * (1.28 + innerHeat * 2.05);
    return vec4(color * alpha, alpha);
  }

  // ACES Filmic tone mapping for rich IMAX incandescent highlights
  vec3 acesToneMap(vec3 x) {
    const float a = 2.51;
    const float b = 0.03;
    const float c = 2.43;
    const float d = 0.59;
    const float e = 0.14;
    return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
  }

  void main() {
    vec2 frag = gl_FragCoord.xy;
    vec2 uv = (frag - 0.5 * uResolution.xy) / uResolution.y;

    // Art-directed framing: right-balanced on desktop hero, drifting cleanly toward center on scroll
    uv -= uCenterShift;

    // Iconic Interstellar cinematic tilt (~ -9.5 deg)
    float roll = -0.165 + uScroll * 0.09;
    uv = rot2D(roll) * uv;

    // Slight elevation above equatorial plane frames both upper arch AND lower under-arch clearly
    float camDist = mix(13.6, 16.6, uScroll) / uZoom;
    float camElev = 0.132 + uMouse.y * 0.13 + uScroll * 0.15;
    float camAzim = uMouse.x * 0.24 + uScroll * 0.34;

    vec3 ro = vec3(
      camDist * sin(camAzim) * cos(camElev),
      camDist * sin(camElev),
      camDist * cos(camAzim) * cos(camElev)
    );

    vec3 forward = normalize(-ro);
    vec3 worldUp = vec3(0.0, 1.0, 0.0);
    vec3 right = normalize(cross(forward, worldUp));
    vec3 up = cross(right, forward);

    float fov = 1.18;
    vec3 rd = normalize(forward * fov + right * uv.x + up * uv.y);

    // Null-geodesic integration state
    vec3 pos = ro;
    vec3 vel = rd;
    vec3 hVec = cross(pos, vel);
    float h2 = dot(hVec, hVec);

    vec3 accumLight = vec3(0.0);
    float transmittance = 1.0;
    float photonRingGlow = 0.0;
    float minRadius = 100.0;
    bool captured = false;

    const int MAX_STEPS = 112;

    for (int i = 0; i < MAX_STEPS; i++) {
      float r2 = dot(pos, pos);
      float r = sqrt(r2);
      minRadius = min(minRadius, r);

      // Event horizon capture (Schwarzschild radius r_s = 1.0)
      if (r < 1.02) {
        captured = true;
        break;
      }

      // Escaped gravitational well
      if (r > 34.0 && dot(pos, vel) > 0.0) {
        break;
      }

      // Adaptive step: ultra-crisp around photon sphere, efficient in far field
      float dt = clamp(r * 0.072, 0.048, 0.48);

      // Exact Schwarzschild null-geodesic bending
      vec3 acc = -1.5 * h2 * pos / (r2 * r2 * r);
      vel = normalize(vel + acc * dt);
      vec3 nextPos = pos + vel * dt;

      // Razor-sharp Einstein photon-ring grazing light near photon sphere (r ~ 1.5 r_s)
      float photonProx = exp(-abs(r - 1.54) * 6.4);
      photonRingGlow += photonProx * dt * 0.25 * transmittance;

      // Fast analytical equatorial plasma corona (adds realistic volumetric IMAX glow at near-zero GPU cost)
      float absY = abs(pos.y);
      if (absY < 0.72 && r > 2.15 && r < 11.4) {
        float coronaR = smoothstep(2.15, 2.75, r) * (1.0 - smoothstep(4.2, 11.4, r));
        float coronaY = exp(-(absY * absY) / 0.065);
        float innerGlow = exp(-(r - 2.2) * 0.55);
        vec3 coronaCol = mix(vec3(0.95, 0.52, 0.16), vec3(1.0, 0.88, 0.68), innerGlow);
        accumLight += coronaCol * coronaR * coronaY * dt * (0.28 + 0.55 * innerGlow) * transmittance;
      }

      // Exact equatorial plane crossing (primary front disk, upper/lower lensed arches, and Einstein ring)
      if ((pos.y <= 0.0 && nextPos.y > 0.0) || (pos.y >= 0.0 && nextPos.y < 0.0)) {
        float frac = abs(pos.y) / (abs(pos.y) + abs(nextPos.y) + 1e-5);
        vec3 hitPos = mix(pos, nextPos, frac);
        vec4 hit = sampleAccretionDisk(hitPos, vel);
        if (hit.a > 0.001) {
          accumLight += hit.rgb * transmittance;
          transmittance *= (1.0 - hit.a * 0.82);
        }
      }

      pos = nextPos;
      if (transmittance < 0.015) {
        break;
      }
    }

    vec3 finalColor = accumLight;

    // Iconic razor-thin golden-white Einstein photon ring encircling the pitch-black shadow
    finalColor += vec3(1.0, 0.87, 0.62) * pow(photonRingGlow, 1.38) * 1.55;

    // Subtle cinematic IMAX lens halation around the bright horizontal accretion disk & inner ring
    float haloMask = exp(-abs(uv.y) * 9.5) * exp(-abs(uv.x) * 1.35) * (1.0 - smoothstep(0.18, 0.28, length(uv)) * 0.25);
    float ringHalo = exp(-abs(length(uv) - 0.23) * 14.0);
    finalColor += vec3(1.0, 0.68, 0.32) * (haloMask * 0.065 + ringHalo * 0.09);

    // Gravitationally lensed stars (only for rays that escaped the event horizon)
    if (!captured) {
      vec3 bg = sampleStarfield(vel);
      finalColor += bg * transmittance;
    }

    // Gentle scroll dimming so lower content sections remain effortlessly readable
    float scrollFade = mix(1.0, 0.56, smoothstep(0.15, 0.85, uScroll));
    finalColor *= scrollFade;

    // ACES Filmic tone mapping + gamma + subtle dither (zero banding in dark gradients)
    finalColor = acesToneMap(finalColor * 1.15);
    finalColor = pow(finalColor, vec3(1.0 / 2.15));

    float dither = (hash12(frag + fract(uRealTime)) - 0.5) / 255.0;
    finalColor += dither;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

export default function ThreeScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      powerPreference: 'high-performance',
    });

    const getPixelRatio = () => Math.min(window.devicePixelRatio || 1, 1.35);
    renderer.setPixelRatio(getPixelRatio());
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uResolution: { value: new THREE.Vector2() },
      uPhase: { value: 0 },
      uRealTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
      uCenterShift: { value: new THREE.Vector2(0.30, 0.02) },
      uZoom: { value: 1.06 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthTest: false,
      depthWrite: false,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentSpeed = prefersReducedMotion ? 0.25 : 1.0;
    let targetSpeed = currentSpeed;

    const updateResolution = () => {
      const dpr = getPixelRatio();
      renderer.setPixelRatio(dpr);
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uResolution.value.set(
        window.innerWidth * dpr,
        window.innerHeight * dpr,
      );
    };

    const handlePointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2.0;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2.0;
    };

    const handleModeEvent = (e: Event) => {
      const custom = e as CustomEvent<{ speed?: number }>;
      if (typeof custom.detail?.speed === 'number') {
        targetSpeed = custom.detail.speed;
      }
    };

    window.addEventListener('resize', updateResolution);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('gargantua:mode', handleModeEvent);
    updateResolution();

    const clock = new THREE.Clock();
    let animId = 0;
    let realTime = 0;
    let orbitalPhase = 0;

    const renderLoop = () => {
      animId = requestAnimationFrame(renderLoop);
      if (document.hidden) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      currentSpeed += (targetSpeed - currentSpeed) * 0.05;
      realTime += delta;
      orbitalPhase += delta * currentSpeed;

      uniforms.uRealTime.value = realTime;
      uniforms.uPhase.value = orbitalPhase;

      const docHeight = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const scrollNorm = Math.min(1, Math.max(0, window.scrollY / docHeight));
      uniforms.uScroll.value += (scrollNorm - uniforms.uScroll.value) * 0.07;

      uniforms.uMouse.value.x += (targetMouseX - uniforms.uMouse.value.x) * 0.04;
      uniforms.uMouse.value.y += (targetMouseY - uniforms.uMouse.value.y) * 0.04;

      // Responsive art-directed framing: right-balanced on desktop hero, centered deeper on scroll
      const isDesktop = window.innerWidth >= 960;
      const desiredX = isDesktop ? 0.30 * (1.0 - uniforms.uScroll.value * 0.72) : 0.0;
      const desiredY = isDesktop
        ? 0.02 - uniforms.uScroll.value * 0.06
        : 0.14 - uniforms.uScroll.value * 0.12;
      uniforms.uCenterShift.value.set(desiredX, desiredY);
      uniforms.uZoom.value = isDesktop ? 1.06 : 0.78;

      renderer.render(scene, camera);
    };

    renderLoop();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', updateResolution);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('gargantua:mode', handleModeEvent);
      quad.geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="gargantua-scene"
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full pointer-events-none"
    />
  );
}
