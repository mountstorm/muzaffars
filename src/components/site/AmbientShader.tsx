'use client';

import { useEffect, useRef } from 'react';

/**
 * The ambient field, alive: the four portrait-coloured glows from `.ambient`
 * drift and warp like ink in water. Draws only the glows (transparent
 * elsewhere), so the CSS gradient underneath stays the fallback when WebGL is
 * missing and the theme's --bg still shows through.
 */
const FRAG = `
precision mediump float;
uniform vec2 res;
uniform float t;
uniform vec4 a1, a2, a3;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
}

// One glow: soft falloff around a slowly orbiting centre.
float glow(vec2 p, vec2 c, float r, float s) {
  c += 0.07 * vec2(sin(t * s), cos(t * s * 1.3));
  return smoothstep(r, 0.0, length(p - c));
}

// Paints colour c over what is there (premultiplied alpha).
vec4 over(vec4 dst, vec4 c, float w) {
  float a = c.a * w * 1.8; // stronger than the CSS field, so the motion reads
  return vec4(c.rgb * a + dst.rgb * (1.0 - a), a + dst.a * (1.0 - a));
}

void main() {
  vec2 uv = gl_FragCoord.xy / res;
  vec2 p = vec2(uv.x * res.x / res.y, uv.y);
  float ar = res.x / res.y;
  // Domain warp: two noise lookups bend the space the glows sit in.
  p += 0.12 * vec2(noise(p * 2.0 + t * 0.05), noise(p * 2.0 - t * 0.04 + 7.0)) - 0.06;

  vec4 col = vec4(0.0);
  // Same anchors as the CSS gradients (GL's y runs bottom-up).
  col = over(col, a1, glow(p, vec2(0.12 * ar, 1.05), 0.75, 0.11));
  col = over(col, a2, glow(p, vec2(0.92 * ar, 0.92), 0.65, 0.09));
  col = over(col, a3, glow(p, vec2(0.70 * ar, 0.04), 0.55, 0.13));
  col = over(col, a1, glow(p, vec2(0.04 * ar, 0.12), 0.5, 0.07));
  // Dither so the soft ramps do not band on 8-bit screens.
  col.rgb += (hash(gl_FragCoord.xy + t) - 0.5) / 255.0;
  gl_FragColor = col;
}`;

const VERT = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';

/** "rgba(15, 95, 166, 0.16)" -> [0.059, 0.373, 0.651, 0.16] */
function readColor(name: string): number[] {
  const [r, g, b, a = 1] = (getComputedStyle(document.documentElement).getPropertyValue(name).match(/[\d.]+/g) ?? []).map(Number);
  return [r / 255, g / 255, b / 255, a];
}

export default function AmbientShader() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext('webgl', { premultipliedAlpha: true, antialias: false });
    if (!canvas || !gl) return; // No WebGL: the CSS gradient underneath is the background.

    const shader = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    canvas.dataset.live = ''; // CSS drops the static gradients so the glows do not double

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); // one oversized triangle covers the screen
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const setColors = () => ['a1', 'a2', 'a3'].forEach((n, i) => gl.uniform4fv(u(n), readColor(`--amb-${i + 1}`)));
    setColors();
    const themeWatch = new MutationObserver(setColors);
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // Half resolution: the field is all soft gradients, so nobody can tell, and it costs a quarter of the pixels.
    const resize = () => {
      canvas.width = Math.ceil(innerWidth / 2);
      canvas.height = Math.ceil(innerHeight / 2);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u('res'), canvas.width, canvas.height);
    };
    resize();
    addEventListener('resize', resize);

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now() - 40_000; // start mid-drift, not at the symmetric t=0 pose
    let raf = 0;
    const frame = (now: number) => {
      gl.uniform1f(u('t'), (now - t0) / 500); // 2x real time: one drift cycle is ~30 s
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!still) raf = requestAnimationFrame(frame); // rAF already pauses in hidden tabs
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
      themeWatch.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="ambient-shader absolute inset-0 h-full w-full" />;
}
