/* ------------------------------------------------------------------
 * Capri Aesthetics — Phase 2 Native WebGL Water & Reflection Shader
 * - Samples the authentic photographic hero composite with exact
 *   object-fit: cover-equivalent UV mapping (zero jump on activation).
 * - Enhanced interactive cursor ripples (up to 16 active waves, wider
 *   wavefront envelope, soft asymptotic displacement clamp, specular
 *   champagne crest highlights, pointer-enter greeting ripple).
 * - Continuous 3-frequency ambient water movement calibrated strictly
 *   to the real waterline in image-space UV.
 * - Image-space locked disco-ball facet glint reflections and gentle
 *   architectural caustic light ribbons (no flat photo rotation).
 * - Strict GLSL smoothstep(lower, upper, x) with lower < upper everywhere.
 * - Pauses offscreen and on hidden tabs; respects prefers-reduced-motion;
 *   adapts cleanly on low-power / coarse-pointer devices.
 * ------------------------------------------------------------------ */

const MAX_RIPPLES_HIGH = 16;
const MAX_RIPPLES_LOW = 8;
const RIPPLE_INTERVAL_MS = 50;
const RIPPLE_LIFETIME_SEC = 3.2;
const RIPPLE_SPEED_PX = 185.0;
const POINTER_MOVE_THRESHOLD_PX = 3.0;
const POINTER_ENTER_STRENGTH = 0.98;
const DPR_CAP = 1.5;

function buildVertShader(): string {
  return `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;
}

function buildFragShader(maxRipples: number): string {
  return `
precision highp float;
varying vec2 vUv;

uniform sampler2D uTex;
uniform vec2 uSize;          // canvas CSS px size
uniform vec2 uScale;         // visible fraction of image (cover mapping)
uniform vec2 uOffset;        // image-space top-left offset (cover mapping)
uniform float uImgAspect;    // naturalWidth / naturalHeight
uniform float uWaterline;    // image-space y (0=top, 1=bottom) of water surface
uniform vec2 uSphereCenter;  // image-space (x, y) center of real disco ball
uniform float uSphereRadius; // image-space radius relative to image height
uniform vec4 uRips[${maxRipples}]; // (x px, y px, startSec, strength)
uniform float uTime;
uniform float uLife;
uniform float uSpeed;
uniform float uDispScale;    // interactive wave displacement multiplier (px)
uniform float uAmbientScale; // 1.0 desktop, 0.72 mobile

void main() {
  vec2 p = vUv * uSize;
  vec2 baseImgUv = uOffset + vUv * uScale;

  // Water surface mask anchored to the exact photographic waterline.
  float waterMask = smoothstep(uWaterline - 0.014, uWaterline + 0.075, baseImgUv.y);
  float deepWater = smoothstep(uWaterline, min(0.99, uWaterline + 0.28), baseImgUv.y);
  float aboveWater = 1.0 - waterMask;

  // --- 1. Interactive cursor-generated concentric ripples ---
  vec2 ripDisp = vec2(0.0);
  float ripCrest = 0.0;

  for (int i = 0; i < ${maxRipples}; i++) {
    vec4 r = uRips[i];
    if (r.w <= 0.001) continue;
    float age = uTime - r.z;
    if (age < 0.0 || age > uLife) continue;

    vec2 d = p - r.xy;
    float dist = length(d);
    vec2 dir = d / max(dist, 0.001);

    float front = age * uSpeed;
    float delta = dist - front;

    // Wider concentric wave packet (approx. 34px-54px band as it travels)
    float band = 34.0 + age * 8.5;
    float envelope = exp(-(delta * delta) / (2.0 * band * band));
    float spatialFade = exp(-dist * 0.0027);
    float ageNorm = clamp(age / uLife, 0.0, 1.0);
    float timeFade = (1.0 - smoothstep(0.0, 1.0, ageNorm));
    timeFade = timeFade * timeFade;
    float birth = smoothstep(0.0, 0.08, age);

    float wave = sin(delta * 0.135);
    float slope = cos(delta * 0.135);
    float amp = envelope * spatialFade * timeFade * birth * r.w;

    ripDisp += dir * wave * amp * uDispScale;
    ripCrest += max(0.0, slope) * amp;
  }

  // Soft asymptotic clamp so overlapping ripples remain realistic and cohesive.
  float rLen = length(ripDisp);
  float maxRipPx = 26.0;
  if (rLen > 0.001) {
    ripDisp = ripDisp * (maxRipPx / (maxRipPx + rLen));
  }
  // Slightly soften interactive displacement on upper architecture while keeping full strength in water.
  ripDisp *= mix(0.56, 1.25, waterMask);

  // --- 2. Continuous 3-frequency ambient water movement ---
  float t = uTime * 1.35;
  float wx1 = sin(p.x * 0.011 + p.y * 0.018 + t * 0.72) * 3.1;
  float wx2 = sin(p.x * 0.023 - p.y * 0.012 - t * 0.54) * 1.65;
  float wx3 = cos(p.x * 0.006 + p.y * 0.039 + t * 0.96) * 0.95;

  float wy1 = cos(p.y * 0.024 + p.x * 0.009 + t * 0.64) * 1.5;
  float wy2 = sin(p.y * 0.044 - p.x * 0.015 - t * 0.86) * 1.2;
  float wy3 = cos(p.y * 0.014 - p.x * 0.027 + t * 0.43) * 0.55;

  // Perspective weighting: gentler right at waterline, richer toward foreground.
  float ambWeight = waterMask * (0.45 + 0.65 * deepWater) * uAmbientScale;
  vec2 ambDisp = vec2(wx1 + wx2 + wx3, wy1 + wy2 + wy3) * ambWeight;

  // Subtle edge attenuation to prevent border clamping artifacts.
  vec2 edgeFade = smoothstep(0.0, 0.045, vUv) * (1.0 - smoothstep(0.955, 1.0, vUv));
  vec2 totalDisp = (ripDisp + ambDisp) * (edgeFade.x * edgeFade.y);

  vec2 sampleUv = clamp(baseImgUv + (totalDisp / uSize) * uScale, vec2(0.001), vec2(0.999));
  vec3 color = texture2D(uTex, vec2(sampleUv.x, 1.0 - sampleUv.y)).rgb;
  float lum = dot(color, vec3(0.299, 0.587, 0.114));

  vec3 champagne = vec3(1.0, 0.91, 0.74);

  // --- 3. Foreground ambient water shimmer & interactive wave crest highlights ---
  float shimA = sin(p.x * 0.022 + p.y * 0.052 + t * 1.15);
  float shimB = cos(p.x * 0.017 - p.y * 0.038 + t * 0.88);
  float shimmer = smoothstep(0.15, 0.92, (shimA * shimB) * 0.5 + 0.5);
  float shimmerStrength = 0.068 * waterMask * (0.28 + 0.95 * lum) * uAmbientScale;
  color += champagne * shimmer * shimmerStrength;

  // Crisp luminous champagne edge on interactive cursor ripple crests
  float ripLightMask = mix(0.36, 1.0, waterMask);
  float ripSpec = clamp(ripCrest, 0.0, 1.55) * 0.098 * ripLightMask * (0.40 + 0.88 * lum + 0.16);
  color += champagne * ripSpec;

  // --- 4. Mirrored Disco Ball traveling facet reflections (spherical lighting, NO flat rotation) ---
  vec2 sp = vec2((baseImgUv.x - uSphereCenter.x) * uImgAspect, baseImgUv.y - uSphereCenter.y);
  float sr = length(sp) / max(uSphereRadius, 0.001);
  float sphereMask = 1.0 - smoothstep(0.92, 1.0, sr);

  if (sphereMask > 0.001) {
    vec2 sn = sp / max(uSphereRadius, 0.001);
    float sz = sqrt(max(0.0, 1.0 - dot(sn, sn)));
    // Approximate mirror tile longitude/latitude to create organic sweeping facet glints
    float lon = atan(sn.x, sz);
    float lat = asin(clamp(sn.y, -1.0, 1.0));
    float tileX = floor((lon + 1.57) * 8.2);
    float tileY = floor((lat + 1.57) * 8.2);
    float tilePhase = fract(sin(tileX * 127.1 + tileY * 311.7) * 43758.5453);

    // Slow sweeping directional highlight across the sphere
    float sweep1 = pow(max(0.0, cos(lon * 1.4 - uTime * 0.52 + lat * 0.5)), 6.0);
    float sweep2 = pow(max(0.0, cos(lon * 2.1 + uTime * 0.34 - 0.8)), 8.0);
    // Gentle individual facet twinkle aligned to real tile lattice
    float twinkle = pow(max(0.0, sin(uTime * (0.95 + tilePhase * 0.7) + tilePhase * 6.2831)), 10.0);
    float facetLight = (sweep1 * 0.55 + sweep2 * 0.35 + twinkle * 0.85) * (0.35 + 0.85 * lum);
    color += champagne * facetLight * sphereMask * 0.135;
  }

  // Subtle shimmering mirrored-sphere reflection directly below the sphere in the water
  float refY = 2.0 * uWaterline - uSphereCenter.y;
  vec2 rp = vec2((baseImgUv.x - uSphereCenter.x) * uImgAspect, (baseImgUv.y - refY) * 0.92);
  float refMask = (1.0 - smoothstep(0.65, 1.35, length(rp) / max(uSphereRadius, 0.001))) * waterMask;
  float refGlint = 0.5 + 0.5 * sin(baseImgUv.y * 120.0 - uTime * 2.1 + sin(baseImgUv.x * 55.0 + uTime * 0.8));
  color += champagne * refGlint * refMask * 0.052 * (0.3 + lum);

  // --- 5. Organic domain-warped architectural caustics & soft mirrored-sphere light shimmer ---
  vec2 archDist = vec2((baseImgUv.x - uSphereCenter.x) * uImgAspect / 0.31, (baseImgUv.y - (uSphereCenter.y - 0.04)) / 0.31);
  float archZone = (1.0 - smoothstep(0.18, 1.05, length(archDist))) * aboveWater * (1.0 - sphereMask * 0.8);
  // Domain-warped non-periodic water-caustic filaments (avoids regular grid patterns)
  vec2 q = vec2(baseImgUv.x * uImgAspect, baseImgUv.y) * 9.5;
  q += vec2(
    sin(q.y * 1.13 + uTime * 0.48) * 0.65 + cos(q.x * 0.77 - uTime * 0.36) * 0.45,
    cos(q.x * 1.07 - uTime * 0.42) * 0.65 + sin(q.y * 0.83 + uTime * 0.51) * 0.45
  );
  float ribbon1 = 1.0 - abs(sin(q.x * 1.7 + q.y * 1.15 - uTime * 0.58));
  float ribbon2 = 1.0 - abs(cos(q.x * 1.1 - q.y * 1.85 + uTime * 0.46));
  float caustic = pow(clamp(ribbon1 * ribbon2, 0.0, 1.0), 3.2);
  // Subtle organic traveling light sweep echoing the mirrored sphere onto the stone alcove
  float wallSweep = pow(max(0.0, sin((baseImgUv.x - uSphereCenter.x) * 14.0 - uTime * 0.65 + baseImgUv.y * 6.0)), 6.0);
  float nearWaterWall = smoothstep(uWaterline - 0.16, uWaterline - 0.005, baseImgUv.y) * aboveWater * smoothstep(0.45, 0.74, baseImgUv.x);
  color += champagne * (caustic * 0.048 * archZone * (0.35 + lum) + wallSweep * 0.032 * archZone + caustic * 0.022 * nearWaterWall);

  gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}`;
}

export interface HeroArtworkConfig {
  src: string;
  objectPosition: [number, number];
  waterline: number;
  sphereCenter: [number, number];
  sphereRadiusH: number;
}

export interface WaterOptions {
  artwork: HeroArtworkConfig;
  coarsePointer: boolean;
  onReady?: () => void;
  onFail?: () => void;
}

export interface WaterHandle {
  destroy: () => void;
  /** Programmatically trigger a gentle ripple at container-relative normalized coords (0..1). */
  triggerRipple: (nx: number, ny: number, strength?: number) => void;
}

export function startWaterHero(
  container: HTMLElement,
  canvas: HTMLCanvasElement,
  opts: WaterOptions
): WaterHandle | null {
  let gl: WebGLRenderingContext | null = null;
  try {
    gl = (canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      premultipliedAlpha: false,
      powerPreference: "default",
    }) || canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
  } catch {
    gl = null;
  }
  if (!gl) {
    opts.onFail?.();
    return null;
  }
  const ctx: WebGLRenderingContext = gl;

  // Check uniform capacity so lower-end GPUs safely use a compact shader config.
  const maxUniforms = Number(ctx.getParameter(ctx.MAX_FRAGMENT_UNIFORM_VECTORS) || 16);
  const lowTier = opts.coarsePointer || maxUniforms < 32;
  const maxRipples = lowTier ? MAX_RIPPLES_LOW : MAX_RIPPLES_HIGH;
  const dispScale = lowTier ? 12.5 : 17.5;
  const ambientScale = opts.coarsePointer ? 0.82 : 1.0;
  const frameInterval = opts.coarsePointer ? 1000 / 30 : 1000 / 60;

  let program: WebGLProgram | null = null;
  let vsHandle: WebGLShader | null = null;
  let fsHandle: WebGLShader | null = null;
  let texture: WebGLTexture | null = null;
  let buffer: WebGLBuffer | null = null;
  let img: HTMLImageElement | null = null;
  let rafId = 0;
  let running = false;
  let destroyed = false;
  let visible = true;
  let ready = false;
  let lastFrame = 0;
  const startTime = performance.now();
  let lastSpawn = 0;
  let lastPt: { x: number; y: number; t: number } | null = null;
  let rippleIdx = 0;

  const rips = new Float32Array(maxRipples * 4);
  const ripStart = new Array<number>(maxRipples).fill(-100);

  let uTimeLoc: WebGLUniformLocation | null = null;
  let uRipsLoc: WebGLUniformLocation | null = null;
  let uSizeLoc: WebGLUniformLocation | null = null;
  let uScaleLoc: WebGLUniformLocation | null = null;
  let uOffsetLoc: WebGLUniformLocation | null = null;

  const cleanups: Array<() => void> = [];

  function compile(type: number, source: string) {
    const s = ctx.createShader(type);
    if (!s) throw new Error("Failed to create WebGL shader");
    ctx.shaderSource(s, source);
    ctx.compileShader(s);
    if (!ctx.getShaderParameter(s, ctx.COMPILE_STATUS)) {
      const info = ctx.getShaderInfoLog(s) || "Shader compile error";
      ctx.deleteShader(s);
      throw new Error(info);
    }
    return s;
  }

  function setup(loadedImg: HTMLImageElement) {
    vsHandle = compile(ctx.VERTEX_SHADER, buildVertShader());
    fsHandle = compile(ctx.FRAGMENT_SHADER, buildFragShader(maxRipples));
    program = ctx.createProgram();
    if (!program) throw new Error("Failed to create WebGL program");
    ctx.attachShader(program, vsHandle);
    ctx.attachShader(program, fsHandle);
    ctx.linkProgram(program);
    if (!ctx.getProgramParameter(program, ctx.LINK_STATUS)) {
      throw new Error(ctx.getProgramInfoLog(program) || "Program link error");
    }
    ctx.useProgram(program);

    buffer = ctx.createBuffer();
    ctx.bindBuffer(ctx.ARRAY_BUFFER, buffer);
    ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), ctx.STATIC_DRAW);
    const loc = ctx.getAttribLocation(program, "aPos");
    ctx.enableVertexAttribArray(loc);
    ctx.vertexAttribPointer(loc, 2, ctx.FLOAT, false, 0, 0);

    texture = ctx.createTexture();
    ctx.bindTexture(ctx.TEXTURE_2D, texture);
    ctx.pixelStorei(ctx.UNPACK_FLIP_Y_WEBGL, true);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_S, ctx.CLAMP_TO_EDGE);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_WRAP_T, ctx.CLAMP_TO_EDGE);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MIN_FILTER, ctx.LINEAR);
    ctx.texParameteri(ctx.TEXTURE_2D, ctx.TEXTURE_MAG_FILTER, ctx.LINEAR);
    ctx.texImage2D(ctx.TEXTURE_2D, 0, ctx.RGB, ctx.RGB, ctx.UNSIGNED_BYTE, loadedImg);
    ctx.pixelStorei(ctx.UNPACK_FLIP_Y_WEBGL, false);

    uTimeLoc = ctx.getUniformLocation(program, "uTime");
    uRipsLoc = ctx.getUniformLocation(program, "uRips");
    uSizeLoc = ctx.getUniformLocation(program, "uSize");
    uScaleLoc = ctx.getUniformLocation(program, "uScale");
    uOffsetLoc = ctx.getUniformLocation(program, "uOffset");

    const { waterline, sphereCenter, sphereRadiusH } = opts.artwork;
    ctx.uniform1f(ctx.getUniformLocation(program, "uImgAspect"), loadedImg.naturalWidth / loadedImg.naturalHeight);
    ctx.uniform1f(ctx.getUniformLocation(program, "uWaterline"), waterline);
    ctx.uniform2f(ctx.getUniformLocation(program, "uSphereCenter"), sphereCenter[0], sphereCenter[1]);
    ctx.uniform1f(ctx.getUniformLocation(program, "uSphereRadius"), sphereRadiusH);
    ctx.uniform1f(ctx.getUniformLocation(program, "uLife"), RIPPLE_LIFETIME_SEC);
    ctx.uniform1f(ctx.getUniformLocation(program, "uSpeed"), RIPPLE_SPEED_PX);
    ctx.uniform1f(ctx.getUniformLocation(program, "uDispScale"), dispScale);
    ctx.uniform1f(ctx.getUniformLocation(program, "uAmbientScale"), ambientScale);
  }

  function resize() {
    if (!program || !img) return;
    const rect = canvas.getBoundingClientRect();
    const W = rect.width;
    const H = rect.height;
    if (!W || !H) return;

    const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
    const cw = Math.round(W * dpr);
    const ch = Math.round(H * dpr);
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    ctx.viewport(0, 0, cw, ch);

    // Exact object-fit: cover mapping matching the underlying static <img>.
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const s = Math.max(W / iw, H / ih);
    const dw = iw * s;
    const dh = ih * s;
    const [px, py] = opts.artwork.objectPosition;
    const ox = (W - dw) * px;
    const oy = (H - dh) * py;

    ctx.useProgram(program);
    ctx.uniform2f(uSizeLoc, W, H);
    ctx.uniform2f(uScaleLoc, W / dw, H / dh);
    ctx.uniform2f(uOffsetLoc, -ox / dw, -oy / dh);
  }

  function spawn(x: number, y: number, strength: number, now: number) {
    const i = rippleIdx;
    rippleIdx = (rippleIdx + 1) % maxRipples;
    const t = (now - startTime) / 1000;
    rips[i * 4] = x;
    rips[i * 4 + 1] = y;
    rips[i * 4 + 2] = t;
    rips[i * 4 + 3] = strength;
    ripStart[i] = t;
  }

  function draw(now: number) {
    if (!program || !ready) return;
    const t = (now - startTime) / 1000;
    for (let i = 0; i < maxRipples; i++) {
      if (t - ripStart[i] > RIPPLE_LIFETIME_SEC) {
        rips[i * 4 + 3] = 0;
      }
    }
    ctx.useProgram(program);
    ctx.uniform1f(uTimeLoc, t);
    ctx.uniform4fv(uRipsLoc, rips);
    ctx.drawArrays(ctx.TRIANGLE_STRIP, 0, 4);
  }

  function frame(now: number) {
    rafId = 0;
    if (destroyed || !running) return;
    if (now - lastFrame >= frameInterval) {
      lastFrame = now;
      draw(now);
    }
    rafId = requestAnimationFrame(frame);
  }

  function play() {
    if (destroyed || running || !ready || !visible || document.hidden) return;
    running = true;
    rafId = requestAnimationFrame(frame);
  }

  function pause() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  function onPointerEnter(e: PointerEvent) {
    if (e.pointerType !== "mouse" || opts.coarsePointer || !ready) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
      const now = performance.now();
      spawn(x, y, POINTER_ENTER_STRENGTH, now);
      lastSpawn = now;
      lastPt = { x, y, t: now };
      play();
    }
  }

  function onPointerMove(e: PointerEvent) {
    if (e.pointerType !== "mouse" || opts.coarsePointer || !ready) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
    const now = performance.now();
    if (lastPt) {
      const dist = Math.hypot(x - lastPt.x, y - lastPt.y);
      const dt = Math.max(1, now - lastPt.t);
      const speed = (dist / dt) * 1000;
      if (now - lastSpawn >= RIPPLE_INTERVAL_MS && dist >= POINTER_MOVE_THRESHOLD_PX) {
        const strength = Math.min(1.28, Math.max(0.58, speed / 950));
        spawn(x, y, strength, now);
        lastSpawn = now;
        lastPt = { x, y, t: now };
        play();
      }
    } else {
      spawn(x, y, POINTER_ENTER_STRENGTH, now);
      lastSpawn = now;
      lastPt = { x, y, t: now };
      play();
    }
  }

  function onPointerLeave() {
    lastPt = null;
  }

  function onContextLost(e: Event) {
    e.preventDefault();
    destroyed = true;
    ready = false;
    pause();
    canvas.classList.remove("is-live");
    opts.onFail?.();
  }

  const ro = new ResizeObserver(() => {
    if (!ready || destroyed) return;
    resize();
    draw(performance.now());
  });
  ro.observe(canvas);

  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
      else pause();
    },
    { threshold: 0 }
  );
  io.observe(container);

  const onVis = () => (document.hidden ? pause() : play());
  document.addEventListener("visibilitychange", onVis);
  canvas.addEventListener("webglcontextlost", onContextLost, false);

  if (!opts.coarsePointer) {
    container.addEventListener("pointerenter", onPointerEnter, { passive: true });
    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave, { passive: true });
    cleanups.push(() => container.removeEventListener("pointerenter", onPointerEnter));
    cleanups.push(() => container.removeEventListener("pointermove", onPointerMove));
    cleanups.push(() => container.removeEventListener("pointerleave", onPointerLeave));
  }

  cleanups.push(() => ro.disconnect());
  cleanups.push(() => io.disconnect());
  cleanups.push(() => document.removeEventListener("visibilitychange", onVis));
  cleanups.push(() => canvas.removeEventListener("webglcontextlost", onContextLost));

  img = new Image();
  img.decoding = "async";
  img.onload = () => {
    if (destroyed || !img) return;
    try {
      setup(img);
      ready = true;
      resize();
      // Subtle opening water ripple near the sphere reflection to welcome the viewer.
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        spawn(rect.width * opts.artwork.sphereCenter[0], rect.height * 0.78, 0.72, performance.now());
      }
      draw(performance.now());
      canvas.classList.add("is-live");
      canvas.dataset.glReady = "true";
      opts.onReady?.();
      play();
    } catch {
      ready = false;
      opts.onFail?.();
    }
  };
  img.onerror = () => opts.onFail?.();
  img.src = opts.artwork.src;

  return {
    triggerRipple(nx: number, ny: number, strength = 1.0) {
      if (destroyed || !ready) return;
      const rect = canvas.getBoundingClientRect();
      spawn(rect.width * nx, rect.height * ny, strength, performance.now());
      play();
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      ready = false;
      pause();
      cleanups.forEach((fn) => fn());
      try {
        if (texture) ctx.deleteTexture(texture);
        if (buffer) ctx.deleteBuffer(buffer);
        if (program) ctx.deleteProgram(program);
        if (vsHandle) ctx.deleteShader(vsHandle);
        if (fsHandle) ctx.deleteShader(fsHandle);
        const lose = ctx.getExtension("WEBGL_lose_context");
        lose?.loseContext();
      } catch {
        /* ignore cleanup errors */
      }
      canvas.classList.remove("is-live");
      delete canvas.dataset.glReady;
    },
  };
}
