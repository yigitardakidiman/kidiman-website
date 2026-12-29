import { useEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';
import { whenHeroReady } from '../lib/heroReady';
import { isSnowSeason } from '../lib/snowSeason';

// Flakes are drawn in a few opacity layers, one fill() per layer.
const ALPHA_LAYERS = 4;
const layerAlpha = (layer) => 0.25 + ((layer + 0.5) / ALPHA_LAYERS) * 0.55;

function createFlake(width, height, randomY = true) {
  // depth: 0 = far (small, slow, faint), 1 = near (big, fast, bright)
  const depth = Math.random();
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -10,
    depth,
    r: 0.6 + depth * 2.2,
    speed: 0.25 + depth * 0.9,
    drift: (Math.random() - 0.5) * 0.3,
    sway: 0.4 + Math.random() * 0.8,
    phase: Math.random() * Math.PI * 2,
    layer: Math.min(ALPHA_LAYERS - 1, Math.floor(depth * ALPHA_LAYERS)),
  };
}

// clientWidth leaves out the page scrollbar, which the fixed canvas doesn't cover.
const viewportWidth = () => document.documentElement.clientWidth || window.innerWidth;

// --- Snow piles on boxes -------------------------------------------------

const BIN_W = 3; // px per height-map column
const MAX_PILE = 9; // px, tallest falling snow can pile up
const MAX_MOUND = 40; // px, tallest heap a collapsed snowman can leave
const SNOW = '#f3f5f8'; // piles, balls and snowmen share one colour, so they melt into each other
const LAND_DEPTH = 0.35; // flakes "behind" this depth fall past boxes
// Rounded boxes in the page (Tailwind rounded-* or the shared .card-base), plus the footer: its top edge is a long, flat
// "ground" for snow to pile on and snowballs to land on.
const LEDGE_SELECTOR = 'main [class*="rounded-"], main .card-base, body footer';
const MAX_LEDGES = 80;
const NAVBAR_H = 64; // px at the top of the screen covered by the floating navbar

// --- Snowballs -----------------------------------------------------------

const GRAVITY = 0.35; // px / frame²
const BALL_MIN_R = 5; // smaller than this just crumbles on release
const BALL_MAX_R = 26;
const SPLAT_SPEED = 7; // impacts faster than this burst the ball
const MAX_THROW = 38; // px / frame
const GRAB_PILE = 1.2; // px of snow needed under the cursor to start a ball

// --- Snowmen -------------------------------------------------------------
// A ball that comes to rest on a box stays there as a base. Dropping a
// ball (not much bigger) onto the top of a stack adds it: 2 balls get a face
// and arms, 3 get a scarf. The top ball can be picked up again. A hard throw
// breaks parts off and a ball too heavy for the head flattens the whole thing;
// either way the snow stays on the box as a heap to build from again.

const MAX_STACKS = 3;
const STACK_DELAY = 20; // frames a ball must rest on a box before it stays
const MAX_PARTS = 3;
// With a mouse, a small finished snowman shows up on its own a while after the
// snow starts, as a hint of what the snow can do (no instructions on screen).
const DEMO_DELAY = 9000; // ms after the snow starts
const DEMO_PARTS = [13, 9.5]; // radii, bottom to top
const COAL = '#1c1917';
const CARROT = '#f97316';
const STICK = '#8b6a4c';
const SCARF = '#2563eb';
const SCARF_DARK = '#1d4ed8';

const HINTS = {
  stack: { tr: 'Üstüne bir kartopu daha bırak', en: 'Drop another snowball on top' },
  third: { tr: 'Bir tane daha: atkısı eksik', en: 'One more and it gets a scarf' },
  grab: { tr: 'tut · sürükle · fırlat', en: 'hold · drag · throw' },
};

// No WebGL, or WebGL on a software rasteriser, means the browser composites
// without the GPU: a full-screen animated canvas is expensive there.
function isLowPowerGraphics() {
  try {
    const gl = document.createElement('canvas').getContext('webgl');
    if (!gl) return true;
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /swiftshader|llvmpipe|software|basic render/i.test(renderer);
  } catch {
    return true;
  }
}

function hasSurface(el) {
  const s = getComputedStyle(el);
  if (s.position === 'fixed' || s.visibility === 'hidden' || s.pointerEvents === 'none') return false;
  if (el.tagName === 'IMG' || parseFloat(s.borderTopWidth) > 0) return true;
  const bg = s.backgroundColor;
  return bg && bg !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(bg);
}

// Blocks wait invisibly below the fold until they are scrolled to (see Reveal).
function isRevealed(el) {
  const block = el.closest('[data-reveal]');
  return !block || getComputedStyle(block).opacity === '1';
}

// Outermost visible "boxes": rounded images, and rounded elements with a border or a background.
// Cover links are aria-hidden (the title next to them is the real link) but still hold snow.
function findLedges() {
  const found = [];
  for (const el of document.querySelectorAll(LEDGE_SELECTOR)) {
    if (found.length >= MAX_LEDGES) break;
    if (el.closest('canvas, [aria-hidden="true"]:not(a), [data-no-snow]')) continue;
    if (found.some((other) => other.contains(el))) continue;
    const { width, height } = el.getBoundingClientRect();
    if (width < 60 || height < 28) continue;
    if (!hasSurface(el) || !isRevealed(el)) continue;
    found.push(el);
  }
  return found;
}

function radiusOf(el) {
  return Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, 24);
}

function shake(el, nx, ny, strength) {
  // Page-wide surfaces (the footer) stay put: a whole band wobbling looks broken.
  if (el.getBoundingClientRect().width > window.innerWidth * 0.7) return;
  const d = Math.min(6, 1.5 + strength * 0.25);
  el.animate?.(
    [
      { transform: 'translate(0, 0)' },
      { transform: `translate(${nx * d}px, ${ny * d}px)` },
      { transform: `translate(${-nx * d * 0.4}px, ${-ny * d * 0.4}px)` },
      { transform: 'translate(0, 0)' },
    ],
    { duration: 260, easing: 'ease-out', composite: 'add' },
  );
}

export default function Snowfall() {
  const canvasRef = useRef(null);
  const redrawRef = useRef(null);

  const lenisRef = useRef(null);

  const lenis = useLenis(() => redrawRef.current?.());
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  useEffect(() => {
    if (!isSnowSeason()) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const canvas = canvasRef.current;
    const fixedCtx = canvas?.getContext('2d');
    if (!fixedCtx) return undefined;

    // Piles and snowmen sit on boxes, so they live on a second canvas that is
    // positioned in page coordinates and scrolls with the page. A fixed canvas
    // can't follow scrolling done off the main thread (touch scrolling on phones),
    // so piles drawn on it trail behind their boxes.
    const pileLayer = document.createElement('div');
    pileLayer.setAttribute('aria-hidden', 'true');
    pileLayer.style.cssText =
      'position:absolute;left:0;top:0;width:100%;height:0;overflow:hidden;pointer-events:none;z-index:40;contain:layout paint';
    const pileCanvas = document.createElement('canvas');
    pileCanvas.style.cssText = 'position:absolute;left:0;top:0;will-change:transform';
    pileLayer.appendChild(pileCanvas);
    document.body.appendChild(pileLayer);
    const pileCtx = pileCanvas.getContext('2d');
    // The draw helpers below paint on `ctx`; render switches it between canvases.
    let ctx = fixedCtx;

    const lowPower = isLowPowerGraphics();
    let dpr = 1;
    let width = 0;
    let height = 0;
    let allocHeight = 0; // canvas height in px; only grows, so the mobile URL bar doesn't reallocate it
    let flakes = [];
    let rafId = 0;
    let last = 0;
    let fadeStart = 0; // the snow fades in when it starts

    // Pile canvas placement, in page coordinates: it spans the viewport plus
    // `pileBuffer` above and below, and is moved when scrolling nears its edge.
    let pileBuffer = 0;
    let pileTop = 0;
    let pileHeight = 0;
    let pageHeight = -1;
    let pilesChanged = true; // snow added or moved since the last pile draw
    let gazeMoved = false; // a snowman turned its head since the last pile draw
    let pilesDrawnAt = 0;
    let drawnBoxes = []; // [el, left, pageTop, width] per box at the last pile draw

    let ledges = []; // elements
    const piles = new WeakMap(); // element -> { bins, radius }
    let lastVisible = [];

    // Snowball state
    const pointer = { x: -1, y: -1, history: [] }; // history: { x, y, t }
    let ball = null; // { x, y, vx, vy, r, seed, rot, held, rest }
    let bits = []; // splat particles { x, y, vx, vy, r, life }
    let stacks = []; // snowmen { el, ox, parts: [{ r, pop, seed, rot }] } — ox is x within the box
    let props = []; // flying coal / carrot / scarf / sticks { kind, x, y, vx, vy, rot, vr, s, life }
    let heaps = []; // snow still sliding down into a heap { pile, x, amount, spread, left }
    let hint = null; // { text, stack, life }
    let cursorSet = '';
    let suppressClickUntil = 0;

    const pileFor = (el, w) => {
      let p = piles.get(el);
      const n = Math.max(2, Math.ceil(w / BIN_W));
      if (!p || p.bins.length !== n) {
        p = { bins: new Float32Array(n), radius: radiusOf(el) };
        piles.set(el, p);
      }
      return p;
    };

    // The canvas covers the whole viewport; the navbar floats above it.
    const layoutCanvas = () => {
      // Soft dots don't need retina sharpness; fewer pixels = cheaper full-screen repaints.
      const nextDpr = Math.min(window.devicePixelRatio || 1, lowPower ? 1 : 1.5);
      const nextWidth = viewportWidth();
      height = window.innerHeight;
      // Phones resize the viewport as the URL bar slides in and out while
      // scrolling. Reallocating (and so clearing) the canvases each time
      // flickers, so a shorter viewport just leaves the bottom unused.
      const sameWidth = nextWidth === width && nextDpr === dpr;
      if (sameWidth && height <= allocHeight) return;
      // A new width (rotation, desktop resize) starts over at the current height.
      allocHeight = sameWidth ? Math.max(height, allocHeight) : height;
      dpr = nextDpr;
      width = nextWidth;
      canvas.style.height = `${allocHeight}px`;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(allocHeight * dpr);
      fixedCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      pileBuffer = Math.round(allocHeight * 0.75);
      pileHeight = allocHeight + pileBuffer * 2;
      pileCanvas.width = Math.round(width * dpr);
      pileCanvas.height = Math.round(pileHeight * dpr);
      pileCanvas.style.width = `${width}px`;
      pileCanvas.style.height = `${pileHeight}px`;
      pileTop = Number.NaN; // forces a reposition and redraw
    };

    const refreshLedges = () => {
      ledges = findLedges();
      // The scrollbar can appear or go away without a resize event (page height
      // changes on navigation), which changes the visible width.
      if (viewportWidth() !== width) resize();
    };

    const resize = () => {
      layoutCanvas();
      let target = Math.max(40, Math.min(180, Math.round((width * allocHeight) / 9500)));
      if (lowPower) target = Math.round(target * 0.5);
      if (flakes.length > target) flakes.length = target;
      while (flakes.length < target) flakes.push(createFlake(width, height));
      refreshLedges();
    };

    // Pile height cap shrinks towards the rounded corners.
    const capAt = (i, n, radius, max = MAX_PILE) => {
      const edge = Math.min(i, n - 1 - i) * BIN_W;
      // Snow thins out over the rounded corner (it follows the curve, see cornerDrop).
      const inset = Math.max(0, edge - radius * 0.2);
      return Math.min(max, inset * (max > MAX_PILE ? 1 : 0.45));
    };

    const deposit = (pile, x, amount, spread = 4, max = MAX_PILE) => {
      const { bins, radius } = pile;
      const n = bins.length;
      const c = Math.round(x / BIN_W);
      const s2 = spread * spread * 0.5;
      for (let k = -spread; k <= spread; k++) {
        const i = c + k;
        if (i < 0 || i >= n) continue;
        const add = amount * Math.exp(-(k * k) / s2);
        // Never lowers what's there: a flake landing on a heap leaves it alone.
        bins[i] = Math.max(bins[i], Math.min(capAt(i, n, radius, max), bins[i] + add));
      }
      pilesChanged = true;
    };

    // Leave `area` px² of snow on a pile as a rounded heap. It slides down over a few frames.
    const addHeap = (pile, x, area) => {
      const h = Math.min(MAX_MOUND, Math.sqrt(area / 2.5));
      const spread = Math.max(4, Math.round((h * 2) / BIN_W));
      heaps.push({ pile, x, amount: h / 8, spread, left: 8 });
    };

    const updateHeaps = () => {
      if (!heaps.length) return;
      for (const h of heaps) {
        deposit(h.pile, h.x, h.amount, h.spread, MAX_MOUND);
        h.left -= 1;
      }
      heaps = heaps.filter((h) => h.left > 0);
    };

    // Take snow out of a pile around x; returns the area removed (px²).
    const scoop = (pile, x, reach = 7, rate = 0.5) => {
      const { bins } = pile;
      const c = Math.round(x / BIN_W);
      let area = 0;
      for (let k = -reach; k <= reach; k++) {
        const i = c + k;
        if (i < 0 || i >= bins.length) continue;
        // A tall heap gives snow faster than a thin layer.
        const take = Math.min(bins[i], rate * (1 + bins[i] / 12) * (1 - Math.abs(k) / (reach + 1)));
        bins[i] -= take;
        area += take * BIN_W;
      }
      if (area) pilesChanged = true;
      return area;
    };

    const pileHeightAt = (entry, x) => entry.pile.bins[Math.floor((x - entry.rect.left) / BIN_W)] ?? 0;

    // How far the box's rounded top edge dips below rect.top at x: 0 along the
    // flat middle, up to the corner radius at the very ends.
    const cornerDrop = (rect, radius, x) => {
      const r = Math.min(radius, rect.height / 2, rect.width / 2);
      if (r <= 0) return 0;
      const d = Math.max(rect.left + r - x, x - (rect.right - r), 0);
      if (d <= 0) return 0;
      const k = Math.min(d, r);
      return r - Math.sqrt(r * r - k * k);
    };

    // How much a ball resting on the box is held up by a heap under it.
    const liftAt = (rect, pile, x) =>
      Math.max(0, (pile?.bins[Math.floor((x - rect.left) / BIN_W)] ?? 0) - MAX_PILE) * 0.8;

    // y of the top of the snow (or of the box itself where there's none) at x.
    const surfaceAt = (entry, x) =>
      entry.rect.top + cornerDrop(entry.rect, entry.pile.radius, x) - pileHeightAt(entry, x);

    // The pile the cursor is on (just above a box's top edge), if any.
    const pileAt = (x, y, visible) => {
      for (const entry of visible) {
        const { rect } = entry;
        if (x < rect.left + 2 || x > rect.right - 2) continue;
        const h = pileHeightAt(entry, x);
        const surface = surfaceAt(entry, x);
        if (y >= surface - 10 && y <= surface + h + 6) return { entry, h };
      }
      return null;
    };

    // Let tall columns slide onto their neighbours so piles look soft.
    const settle = ({ bins, radius }, dt) => {
      const n = bins.length;
      for (let i = 1; i < n; i++) {
        const diff = bins[i] - bins[i - 1];
        // Heaps hold a steeper slope than a thin layer.
        if (Math.abs(diff) > (Math.max(bins[i], bins[i - 1]) > MAX_PILE ? 2 : 0.8)) {
          pilesChanged = true;
          const move = diff * 0.25;
          bins[i] -= move;
          bins[i - 1] += move;
        }
      }
      for (let i = 1; i < n - 1; i++) {
        // Round off the tip of a heap.
        if (bins[i] > MAX_PILE) bins[i] += ((bins[i - 1] + bins[i + 1]) / 2 - bins[i]) * Math.min(0.4, 0.12 * dt);
      }
      for (let i = 0; i < n; i++) {
        // Very slow melt; heaps sink back to a normal layer within a few minutes.
        bins[i] = Math.max(0, bins[i] - (bins[i] > MAX_PILE ? 0.004 : 0.0006) * dt);
      }
      // A heap sliding towards the end of the box doesn't stand there as a wall.
      for (let k = 0; k < Math.min(14, n >> 1); k++) {
        const cap = capAt(k, n, radius, MAX_MOUND);
        bins[k] = Math.min(bins[k], cap);
        bins[n - 1 - k] = Math.min(bins[n - 1 - k], cap);
      }
    };

    const burst = (x, y, r, nx = 0, ny = -1) => {
      const count = Math.round(6 + r * 1.6);
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 1 + Math.random() * (2 + r * 0.12);
        bits.push({
          x: x + Math.cos(a) * r * 0.5,
          y: y + Math.sin(a) * r * 0.5,
          vx: Math.cos(a) * s + nx * 2,
          vy: Math.sin(a) * s + ny * 2 - 1.5,
          r: 0.8 + Math.random() * 1.8,
          life: 1,
        });
      }
    };

    const setCursor = (value) => {
      if (cursorSet === value) return;
      cursorSet = value;
      document.documentElement.style.cursor = value;
    };

    // --- Snowmen -------------------------------------------------------------

    // Part centres in viewport coordinates, bottom to top.
    const stackGeometry = (stack, rect) => {
      const base = stack.parts[0].r;
      const x = Math.max(rect.left + base, Math.min(rect.left + stack.ox, rect.right - base));
      const geo = [];
      let prev = null;
      for (const p of stack.parts) {
        // The base sinks a little into the snow; each ball nestles into the one below.
        const y = prev
          ? prev.y - (prev.r + p.r) * 0.78
          : rect.top +
            cornerDrop(rect, piles.get(stack.el)?.radius ?? 0, x) -
            liftAt(rect, piles.get(stack.el), x) -
            p.r * 0.8;
        prev = { x, y, r: p.r };
        geo.push(prev);
      }
      return geo;
    };

    // Without a cursor to watch, a snowman looks towards the middle of its box.
    const faceOf = (stack, rect) => (stack.ox > rect.width / 2 ? -1 : 1);

    // Turn each finished snowman's gaze smoothly towards the cursor (or the ball in play).
    const updateGaze = (visible, dt) => {
      for (const stack of stacks) {
        if (stack.parts.length < 2) continue;
        const entry = visible.find((v) => v.el === stack.el);
        if (!entry || entry.rect.top < 0 || entry.rect.top > height) continue;
        const face = faceOf(stack, entry.rect);
        const at = ball ?? pointer;
        let tx = face * 0.7;
        let ty = 0;
        if (ball || pointer.x >= 0) {
          const head = stackGeometry(stack, entry.rect).at(-1);
          const dx = at.x - head.x;
          const dy = at.y - head.y;
          // Close by it looks nearly straight at you, further away it turns fully.
          const d = Math.max(90, Math.hypot(dx, dy));
          tx = dx / d;
          ty = dy / d;
        }
        const look = (stack.look ??= { x: tx, y: ty });
        const k = Math.min(1, 0.14 * dt);
        const mx = (tx - look.x) * k;
        const my = (ty - look.y) * k;
        if (Math.abs(mx) + Math.abs(my) < 0.002) continue;
        look.x += mx;
        look.y += my;
        gazeMoved = true;
      }
    };

    // The stack whose top ball is under the cursor, if any.
    const stackAt = (x, y, visible) => {
      for (const stack of stacks) {
        const entry = visible.find((v) => v.el === stack.el);
        if (!entry) continue;
        const top = stackGeometry(stack, entry.rect).at(-1);
        if (Math.hypot(x - top.x, y - top.y) <= top.r + 2) return stack;
      }
      return null;
    };

    // True the first time a hint is asked for (remembered across visits).
    const firstTime = (key) => {
      try {
        if (localStorage.getItem(`snow-hint-${key}`)) return false;
        localStorage.setItem(`snow-hint-${key}`, '1');
      } catch {
        // Storage blocked: still show it, just not remembered.
      }
      return true;
    };
    const hintText = (key) => HINTS[key][document.documentElement.lang?.startsWith('en') ? 'en' : 'tr'];

    const showHint = (key, stack) => {
      if (firstTime(key)) hint = { text: hintText(key), stack, life: 330 };
    };

    // --- Demo snowman and the grab hint (mouse / trackpad only) -----------

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let demoPlaced = !finePointer;
    const demoTimers = [];
    let grabHover = 0; // frames the cursor has rested on grabbable snow
    let grabHinted = !finePointer;
    let cursorHint = null; // { text, life }

    const demoPart = (i) => ({ r: DEMO_PARTS[i], pop: 12, seed: 1.3 + i * 2.1, rot: 0 });

    // Whether an element has actual words within reach of a point: a text block's
    // box is often much wider than its text.
    const textNear = (el, x, y) => {
      const range = document.createRange();
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        range.selectNodeContents(walker.currentNode);
        for (const r of range.getClientRects()) {
          if (x > r.left - 30 && x < r.right + 30 && y > r.top - 4 && y < r.bottom + 4) return true;
        }
      }
      return false;
    };

    const placeDemo = (visible, now) => {
      if (demoPlaced || !fadeStart || now - fadeStart < DEMO_DELAY || ball || stacks.length) return;
      for (const { el, rect } of visible) {
        if (rect.width < 110 || rect.top < NAVBAR_H + 70 || rect.top > height - 30) continue;
        for (const ox of [rect.width - 26, 26]) {
          const x = rect.left + ox;
          // Only where nothing but background is above the box, so no text gets covered.
          const clear = [8, 26, 46].every((dy) => {
            const y = rect.top - dy;
            const hit = document.elementFromPoint(x, y);
            if (!hit || hit === el) return false;
            return hit.contains(el) || (hit.matches('p, h1, h2, h3, div') && !hasSurface(hit) && !textNear(hit, x, y));
          });
          if (!clear) continue;
          demoPlaced = true;
          const stack = { el, ox, parts: [demoPart(0)] };
          stacks.push(stack);
          // Built up one ball at a time.
          for (let i = 1; i < DEMO_PARTS.length; i++) {
            demoTimers.push(
              window.setTimeout(() => {
                if (stacks.includes(stack) && stack.parts.length === i) stack.parts.push(demoPart(i));
              }, i * 300),
            );
          }
          return;
        }
      }
    };

    const addStack = (el, rect, b) => {
      if (stacks.length >= MAX_STACKS) {
        // Make room by melting the oldest lone base; finished snowmen stay.
        const i = stacks.findIndex((s) => s.parts.length < 2);
        if (i === -1) return false;
        const old = stacks[i];
        const oldRect = old.el.isConnected ? old.el.getBoundingClientRect() : null;
        if (oldRect) for (const g of stackGeometry(old, oldRect)) burst(g.x, g.y, g.r * 0.6);
        stacks.splice(i, 1);
      }
      const stack = { el, ox: b.x - rect.left, parts: [{ r: b.r, pop: 10, seed: b.seed, rot: b.rot }] };
      stacks.push(stack);
      showHint('stack', stack);
      return true;
    };

    const spawnProps = (head, body, dirx, withScarf) => {
      const fling = (kind, x, y, s) =>
        props.push({
          kind,
          x,
          y,
          s,
          vx: dirx * (2 + Math.random() * 2) + (Math.random() - 0.5) * 2,
          vy: -2 - Math.random() * 3,
          rot: Math.random() * Math.PI,
          vr: (Math.random() - 0.5) * 0.4,
          life: 1,
        });
      fling('coal', head.x - head.r * 0.33, head.y - head.r * 0.15, head.r);
      fling('coal', head.x + head.r * 0.33, head.y - head.r * 0.15, head.r);
      fling('carrot', head.x, head.y, head.r);
      fling('stick', body.x - body.r, body.y, body.r);
      fling('stick', body.x + body.r, body.y, body.r);
      if (withScarf) fling('scarf', head.x, head.y + head.r, head.r);
    };

    // Break off part `index` and everything above it. The snow (plus `extra` px²
    // from the ball that did it) ends up as a heap on the box.
    const knock = (stack, rect, index, dirx, diry, impact, extra = 0) => {
      const geo = stackGeometry(stack, rect);
      const count = stack.parts.length;
      for (let i = index; i < geo.length; i++) burst(geo[i].x, geo[i].y, geo[i].r, dirx, diry);
      if (count >= 2) spawnProps(geo[count - 1], geo[count - 2], dirx, count >= 3);
      let area = extra;
      for (let i = index; i < count; i++) area += Math.PI * geo[i].r ** 2 * 0.8;
      const pile = piles.get(stack.el);
      if (pile) addHeap(pile, geo[0].x - rect.left + dirx * geo[0].r * 0.5, area);
      stack.parts.length = index;
      if (!index) stacks = stacks.filter((s) => s !== stack);
      if (hint?.stack === stack) hint = null;
      shake(stack.el, dirx, diry, impact);
    };

    // A flying ball meeting a snowman: stack onto it, knock it, or bounce off.
    // Returns true when the ball is used up.
    const collideStacks = (byEl) => {
      for (const stack of stacks) {
        const entry = byEl.get(stack.el);
        if (!entry) continue;
        const geo = stackGeometry(stack, entry.rect);
        for (let i = geo.length - 1; i >= 0; i--) {
          const p = geo[i];
          const dx = ball.x - p.x;
          const dy = ball.y - p.y;
          const sum = ball.r + p.r;
          const d2 = dx * dx + dy * dy;
          if (d2 >= sum * sum) continue;

          const d = Math.sqrt(d2) || 0.001;
          const nx = dx / d;
          const ny = dy / d;
          const impact = -(ball.vx * nx + ball.vy * ny);
          const onTop = i === geo.length - 1 && ny < -0.45;

          // Anything not much bigger than the top ball is accepted and packed
          // down to a nice proportion, so you don't need pixel-perfect sizes.
          if (onTop && stack.parts.length < MAX_PARTS && impact < SPLAT_SPEED && ball.r <= p.r * 1.25) {
            stack.parts.push({
              r: Math.max(4, Math.min(ball.r, p.r * 0.8)),
              pop: 12,
              seed: ball.seed,
              rot: ball.rot,
            });
            burst(p.x, p.y - p.r, ball.r * 0.35);
            if (stack.parts.length === 2) showHint('third', stack);
            else if (hint?.stack === stack) hint = null;
            if (stack.parts.length === MAX_PARTS) burst(p.x, p.y - p.r - ball.r * 2, ball.r * 1.2);
            ball = null;
            return true;
          }

          // Too heavy for the head: everything collapses into one big heap.
          if (onTop && impact > 0 && ball.r > p.r * 1.25) {
            knock(stack, entry.rect, 0, 0, 1, impact, Math.PI * ball.r ** 2 * 0.8);
            burst(ball.x, ball.y, ball.r, nx, ny);
            ball = null;
            return true;
          }

          if (impact > SPLAT_SPEED * 0.8) {
            knock(stack, entry.rect, i, -nx, -ny, impact);
            burst(ball.x, ball.y, ball.r, nx, ny);
            ball = null;
            return true;
          }

          if (impact > 0) {
            ball.x = p.x + nx * sum;
            ball.y = p.y + ny * sum;
            ball.vx += nx * impact * 1.4;
            ball.vy += ny * impact * 1.4;
          }
          // The snowman is finished: roll off instead of balancing.
          if (onTop) ball.vx += (dx === 0 ? (Math.random() < 0.5 ? -1 : 1) : Math.sign(dx)) * 0.6;
          return false;
        }
      }
      return false;
    };

    const updateProps = (dt) => {
      if (!props.length) return;
      for (const p of props) {
        p.vy += GRAVITY * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        p.life -= 0.012 * dt;
      }
      props = props.filter((p) => p.life > 0 && p.y < height + 30);
    };

    // --- Snowball physics ---------------------------------------------------

    const updateBall = (visible, byEl, dt) => {
      if (!ball) return;

      if (ball.held) {
        ball.rot += (pointer.x - ball.x) / ball.r;
        ball.x = pointer.x;
        ball.y = pointer.y;
        // Dragging along a pile keeps rolling more snow into the ball.
        const hit = pileAt(pointer.x, pointer.y, visible);
        if (hit && ball.r < BALL_MAX_R) {
          const area = scoop(hit.entry.pile, pointer.x - hit.entry.rect.left, 7, 0.35 * dt);
          ball.r = Math.min(BALL_MAX_R, Math.sqrt(ball.r * ball.r + (area * 2.4) / Math.PI));
        }
        return;
      }

      ball.vy += GRAVITY * dt;
      ball.vx *= 0.998;
      ball.rot += (ball.vx * dt) / ball.r;
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;

      // Window walls.
      if (ball.x - ball.r < 0 || ball.x + ball.r > width) {
        const speed = Math.abs(ball.vx);
        const nx = ball.x - ball.r < 0 ? 1 : -1;
        if (speed > SPLAT_SPEED * 1.4) {
          burst(ball.x, ball.y, ball.r, nx, 0);
          ball = null;
          return;
        }
        ball.x = nx > 0 ? ball.r : width - ball.r;
        ball.vx = -ball.vx * 0.45;
      }
      if (ball.y - ball.r > height + 40 || ball.y < -height) {
        ball = null;
        return;
      }

      if (collideStacks(byEl)) return;

      // Boxes are solid.
      for (const { el, rect, pile } of visible) {
        const cx = Math.max(rect.left, Math.min(ball.x, rect.right));
        const top = rect.top - liftAt(rect, pile, cx);
        const cy = Math.max(top, Math.min(ball.y, rect.bottom));
        const dx = ball.x - cx;
        const dy = ball.y - cy;
        const d2 = dx * dx + dy * dy;
        if (d2 >= ball.r * ball.r) continue;

        let nx;
        let ny;
        let depth;
        if (d2 > 0.0001) {
          const d = Math.sqrt(d2);
          nx = dx / d;
          ny = dy / d;
          depth = ball.r - d;
        } else {
          // Centre is inside the box: push out through the nearest side.
          const sides = [
            [ball.x - rect.left, -1, 0],
            [rect.right - ball.x, 1, 0],
            [ball.y - top, 0, -1],
            [rect.bottom - ball.y, 0, 1],
          ].sort((a, b) => a[0] - b[0]);
          [, nx, ny] = sides[0];
          depth = sides[0][0] + ball.r;
        }

        const impact = -(ball.vx * nx + ball.vy * ny);
        if (impact <= 0) continue;

        if (impact > SPLAT_SPEED || ball.r < BALL_MIN_R) {
          shake(el, -nx, -ny, impact);
          if (ny < -0.5) deposit(pile, ball.x - rect.left, ball.r * 0.35, Math.round(ball.r / BIN_W) + 2);
          burst(ball.x, ball.y, ball.r, nx, ny);
          ball = null;
          return;
        }

        // Soft bounce.
        ball.x += nx * depth;
        ball.y += ny * depth;
        ball.vx += nx * impact * 1.4;
        ball.vy += ny * impact * 1.4;
        if (impact > 2.5) shake(el, -nx, -ny, impact * 0.5);

        // Resting on top of a box: it stays as a snowman base, or (when there
        // are already enough snowmen) melts into the pile after a moment.
        if (ny < -0.7 && Math.abs(ball.vy) < 1.2) {
          ball.vx *= 0.9;
          ball.rest = (ball.rest || 0) + dt;
          if (ball.rest > STACK_DELAY && Math.abs(ball.vx) < 0.6 && addStack(el, rect, ball)) {
            ball = null;
            return;
          }
          if (ball.rest > 90) {
            deposit(pile, ball.x - rect.left, ball.r * 0.4, Math.round(ball.r / BIN_W) + 2);
            burst(ball.x, ball.y, ball.r * 0.4);
            ball = null;
            return;
          }
        }
      }
    };

    const updateBits = (visible, dt) => {
      if (!bits.length) return;
      const next = [];
      for (const b of bits) {
        b.vy += GRAVITY * 0.7 * dt;
        b.vx *= 0.99;
        const prevY = b.y;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.life -= 0.006 * dt;

        let landed = false;
        if (b.vy > 0) {
          for (const entry of visible) {
            const { rect, pile } = entry;
            if (b.x < rect.left || b.x > rect.right) continue;
            const surface = surfaceAt(entry, b.x);
            if (prevY <= surface && b.y >= surface - 1) {
              deposit(pile, b.x - rect.left, b.r * 0.5, 2);
              landed = true;
              break;
            }
          }
        }
        if (!landed && b.life > 0 && b.y < height + 10) next.push(b);
      }
      bits = next;
    };

    // --- Drawing ------------------------------------------------------------

    // Boxes currently on screen, with fresh positions.
    // Boxes on screen or close to it (the pile canvas reaches past the viewport).
    let visibleScrollY = 0; // window.scrollY when these rects were read
    const collectVisible = () => {
      const visible = [];
      visibleScrollY = window.scrollY;
      for (const el of ledges) {
        if (!el.isConnected) continue;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -height || rect.top > height * 2 || rect.width < 60) continue;
        visible.push({ el, rect, pile: pileFor(el, rect.width) });
      }
      return visible;
    };

    // Adds the pile's outline to the current path (all piles share one fill).
    const tracePile = (rect, pile) => {
      const { bins } = pile;
      let any = false;
      for (let i = 0; i < bins.length; i++) {
        if (bins[i] > 0.3) {
          any = true;
          break;
        }
      }
      if (!any) return;

      // Top of the snow, left to right, then back along the box's rounded top
      // edge, so snow hugs the corners instead of hanging past them.
      const n = bins.length;
      const xs = (i) => Math.min(rect.left + i * BIN_W + BIN_W / 2, rect.right);
      const edge = (x) => rect.top + 0.5 + cornerDrop(rect, pile.radius, x);
      ctx.moveTo(rect.left, edge(rect.left));
      for (let i = 0; i < n; i++) ctx.lineTo(xs(i), edge(xs(i)) - bins[i]);
      ctx.lineTo(rect.right, edge(rect.right));
      for (let i = n - 1; i >= 0; i--) ctx.lineTo(xs(i), edge(xs(i)));
      ctx.closePath();
    };

    // Outline of a hand-packed ball: not quite round, and a bit different for every
    // seed. Adds a closed path; rot turns it as the ball rolls.
    const LUMP_POINTS = 26;
    const traceLump = (x, y, r, seed, rot = 0) => {
      const at = (i) => {
        const a = (i / LUMP_POINTS) * Math.PI * 2;
        const k =
          1 +
          0.032 * Math.sin(2 * a + seed) +
          0.026 * Math.sin(3 * a + seed * 2.3) +
          0.02 * Math.sin(5 * a + seed * 4.1) +
          0.013 * Math.sin(8 * a + seed * 7.7);
        return [x + Math.cos(a + rot) * r * k, y + Math.sin(a + rot) * r * k];
      };
      let [px, py] = at(0);
      const [lx, ly] = at(LUMP_POINTS - 1);
      ctx.moveTo((px + lx) / 2, (py + ly) / 2);
      for (let i = 1; i <= LUMP_POINTS; i++) {
        const [nx, ny] = at(i % LUMP_POINTS);
        ctx.quadraticCurveTo(px, py, (px + nx) / 2, (py + ny) / 2);
        px = nx;
        py = ny;
      }
      ctx.closePath();
    };

    const drawBall = () => {
      if (!ball) return;
      const { x, y, r, seed, rot } = ball;
      // A soft offset copy instead of shadowBlur, which is expensive to raster.
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      traceLump(x, y + 3, r * 1.06, seed, rot);
      ctx.fill();
      const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r * 1.05);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.7, SNOW);
      g.addColorStop(1, '#d8e0eb');
      ctx.globalAlpha = 1;
      ctx.fillStyle = g;
      ctx.beginPath();
      traceLump(x, y, r, seed, rot);
      ctx.fill();
      // A few dents, so you can see it roll.
      ctx.globalAlpha = 0.07;
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = rot + seed + i * 1.9;
        const d = r * (0.3 + 0.13 * i);
        dot(x + Math.cos(a) * d, y + Math.sin(a) * d, r * (0.2 - 0.04 * i));
      }
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#ffffff';
    };

    const dot = (x, y, r) => {
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    };

    // Points along (lx, ly), each -1..1; straight ahead (0, 0) shows just its round end.
    const drawCarrot = (x, y, r, lx = 1, ly = 0) => {
      const w = r * 0.15;
      const tx = lx * r * 0.85;
      const ty = (ly * 0.45 + 0.08) * r;
      const len = Math.hypot(tx, ty) || 1;
      const nx = (-ty / len) * w;
      const ny = (tx / len) * w;
      ctx.fillStyle = CARROT;
      ctx.beginPath();
      ctx.arc(x, y, w, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x + nx, y + ny);
      ctx.lineTo(x + tx, y + ty);
      ctx.lineTo(x - nx, y - ny);
      ctx.closePath();
      ctx.fill();
    };

    // (x, y) is the middle of the neck, r the head's radius.
    const drawScarf = (x, y, r, face = 1) => {
      ctx.fillStyle = SCARF_DARK;
      ctx.beginPath();
      ctx.moveTo(x + face * r * 0.22, y);
      ctx.lineTo(x + face * r * 0.62, y - r * 0.05);
      ctx.lineTo(x + face * r * 0.74, y + r * 0.98);
      ctx.lineTo(x + face * r * 0.32, y + r * 1.04);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = SCARF;
      ctx.lineWidth = r * 0.38;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - r * 0.72, y - r * 0.08);
      ctx.quadraticCurveTo(x, y + r * 0.26, x + r * 0.72, y - r * 0.08);
      ctx.stroke();
    };

    const drawStick = (x0, y0, x1, y1, w) => {
      ctx.strokeStyle = STICK;
      ctx.lineWidth = w;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      // A little twig near the hand.
      const tx = x0 + (x1 - x0) * 0.72;
      const ty = y0 + (y1 - y0) * 0.72;
      ctx.moveTo(tx, ty);
      ctx.lineTo(tx + (x1 - x0) * 0.12, ty - Math.abs(x1 - x0) * 0.22);
      ctx.stroke();
    };

    const drawSnowman = (stack, rect) => {
      const geo = stackGeometry(stack, rect);
      const n = geo.length;
      const base = geo[0];
      const head = geo[n - 1];
      const body = geo[Math.max(0, n - 2)];
      const face = faceOf(stack, rect);
      const look = stack.look ?? { x: face * 0.7, y: 0 };

      ctx.globalAlpha = 1;

      // Arms go behind the body.
      if (n >= 2) {
        const w = Math.max(1.4, body.r * 0.11);
        for (const side of [-1, 1]) {
          const y = body.y - body.r * 0.15;
          drawStick(body.x + side * body.r * 0.7, y, body.x + side * body.r * 1.65, y - body.r * 0.6, w);
        }
      }

      // Snow banked up against the base, so it grows out of the pile.
      const ground = base.y + base.r * 0.8;
      ctx.fillStyle = SNOW;
      ctx.beginPath();
      // Not past the ends of the box.
      const left = Math.max(rect.left + 4, base.x - base.r * 1.5);
      const right = Math.min(rect.right - 4, base.x + base.r * 1.5);
      const radius = piles.get(stack.el)?.radius ?? 0;
      ctx.moveTo(left, Math.max(ground, rect.top + cornerDrop(rect, radius, left)));
      ctx.quadraticCurveTo(base.x - base.r * 0.95, ground - base.r * 0.08, base.x - base.r * 0.8, ground - base.r * 0.55);
      ctx.lineTo(base.x + base.r * 0.8, ground - base.r * 0.55);
      ctx.quadraticCurveTo(Math.min(right, base.x + base.r * 0.95), ground - base.r * 0.08, right, Math.max(ground, rect.top + cornerDrop(rect, radius, right)));
      ctx.closePath();
      ctx.fill();

      stack.parts.forEach((part, i) => {
        const { x, y } = geo[i];
        // Freshly added balls squash-bounce for a moment.
        const r = geo[i].r * (1 + 0.012 * Math.max(0, part.pop));
        // A faint crease where a ball sits on the one below.
        if (i) {
          ctx.globalAlpha = 0.16;
          ctx.fillStyle = '#475569';
          ctx.beginPath();
          ctx.arc(x, y + r * 0.1, r * 0.98, Math.PI * 0.2, Math.PI * 0.8);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.2, x, y, r);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(0.75, SNOW);
        g.addColorStop(1, i ? '#e3e9f1' : SNOW);
        ctx.fillStyle = g;
        ctx.beginPath();
        traceLump(x, y, r, part.seed, part.rot);
        ctx.fill();
      });

      if (n >= 2) {
        if (n >= 3) drawScarf(head.x, head.y + head.r * 0.88, head.r, face);

        // Eyes and carrot turn to where it looks; the eyes are a thin line while blinking.
        const er = Math.max(1.1, head.r * 0.11);
        ctx.fillStyle = COAL;
        ctx.beginPath();
        for (const side of [-1, 1]) {
          const ex = head.x + head.r * (side * 0.33 + look.x * 0.2);
          const ey = head.y + head.r * (look.y * 0.18 - 0.2);
          if (stack.blinking) ctx.rect(ex - er, ey - 0.4, er * 2, 0.9);
          else dot(ex, ey, er);
        }
        ctx.fill();
        drawCarrot(head.x + head.r * look.x * 0.2, head.y + head.r * (0.1 + look.y * 0.16), head.r, look.x, look.y);
      }
      ctx.fillStyle = '#ffffff';
    };

    const drawProps = () => {
      for (const p of props) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, p.life * 2);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        if (p.kind === 'coal') {
          ctx.fillStyle = COAL;
          ctx.beginPath();
          dot(0, 0, Math.max(1.1, p.s * 0.1));
          ctx.fill();
        } else if (p.kind === 'carrot') {
          drawCarrot(-p.s * 0.35, 0, p.s);
        } else if (p.kind === 'scarf') {
          drawScarf(0, -p.s * 0.4, p.s);
        } else {
          drawStick(-p.s * 0.65, p.s * 0.4, p.s * 0.65, -p.s * 0.4, Math.max(1.5, p.s * 0.12));
        }
        ctx.restore();
      }
      ctx.fillStyle = '#ffffff';
    };

    // A small dark pill with text; (x, y) is its centre, or its left middle when left.
    const drawPill = (text, x, y, alpha, left = false, size = 12) => {
      ctx.font = `600 ${size}px ui-sans-serif, system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const w = ctx.measureText(text).width + size * 1.5;
      const h = size * 2;
      const cx = left ? x + w / 2 : x;
      ctx.globalAlpha = alpha * 0.85;
      ctx.fillStyle = '#18181b';
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(cx - w / 2, y - h / 2, w, h, h / 2);
      else ctx.rect(cx - w / 2, y - h / 2, w, h);
      ctx.fill();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#fafafa';
      ctx.fillText(text, cx, y + 0.5);
      ctx.fillStyle = '#ffffff';
    };

    const drawHint = (byEl) => {
      if (!hint) return;
      const entry = byEl.get(hint.stack.el);
      if (!entry || !hint.stack.parts.length) return;
      const geo = stackGeometry(hint.stack, entry.rect);
      const head = geo[geo.length - 1];
      const y = head.y - head.r - 16;
      drawPill(hint.text, head.x, y, Math.min(1, hint.life / 30, (330 - hint.life) / 15));
    };

    // Small and soft, just above-right of the cursor: snow sits on top of a box,
    // so above is open space while below is the box and its label.
    const drawCursorHint = () => {
      if (!cursorHint || pointer.x < 0) return;
      const alpha = Math.min(1, cursorHint.life / 20, (220 - cursorHint.life) / 12) * 0.9;
      drawPill(cursorHint.text, pointer.x + 10, pointer.y - 24, alpha, true, 11);
    };

    // Flakes, the ball in hand or in flight, splats and flying props: these
    // move in screen space, on the fixed canvas.
    const render = (visible, now = performance.now()) => {
      // Clear in device pixels: width * dpr is rarely whole (e.g. 1018px at 125%),
      // and a cleared-by-half last column collects streaks of passing flakes.
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#ffffff';
      const fade = Math.min(1, (now - fadeStart) / 1500);

      // One path + fill per opacity layer instead of one per flake.
      for (let layer = 0; layer < ALPHA_LAYERS; layer++) {
        ctx.globalAlpha = layerAlpha(layer) * fade;
        ctx.beginPath();
        for (const f of flakes) {
          if (f.layer !== layer) continue;
          ctx.moveTo(f.x + f.r, f.y);
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      if (bits.length) {
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        for (const b of bits) {
          // Fade out by shrinking, so all bits can share a single fill.
          const r = b.r * Math.max(0, Math.min(1, b.life * 1.5));
          ctx.moveTo(b.x + r, b.y);
          ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      if (props.length) drawProps();
      drawBall();
      drawCursorHint();
      ctx.globalAlpha = 1;
    };

    const root = document.getElementById('root');

    // Piles, snowmen and hints on the page-positioned canvas. Redrawn only when
    // something changed: not on every scroll frame, since the canvas scrolls
    // along with the boxes by itself.
    const renderPiles = (visible, now) => {
      const sy = visibleScrollY;

      // As tall as the page and no taller, so it never adds scroll room.
      const page = root ? Math.ceil(root.getBoundingClientRect().bottom + sy) : 0;
      if (page !== pageHeight) {
        pageHeight = page;
        pileLayer.style.height = `${page}px`;
      }

      let redraw = false;
      const roomAbove = sy - pileTop;
      const roomBelow = pileTop + pileHeight - (sy + height);
      if (!(roomAbove > pileBuffer * 0.3 && roomBelow > pileBuffer * 0.3)) {
        pileTop = Math.round(sy - pileBuffer);
        pileCanvas.style.transform = `translate3d(0, ${pileTop}px, 0)`;
        redraw = true;
      }
      // Something animating on the piles (a ball, a snowman popping in, a hint).
      if (ball || hint || stacks.some((st) => st.parts.some((p) => p.pop > 0))) redraw = true;
      // New snow shows up a few times a second; it builds up slowly anyway.
      if (pilesChanged && now - pilesDrawnAt > 80) redraw = true;
      if (gazeMoved && now - pilesDrawnAt > 30) redraw = true;
      // A box moved on the page (layout change, hover lift, shake) or came and went.
      if (!redraw) {
        if (visible.length !== drawnBoxes.length) redraw = true;
        else {
          for (let i = 0; i < visible.length; i++) {
            const d = drawnBoxes[i];
            const { el, rect } = visible[i];
            if (
              d[0] !== el ||
              Math.abs(d[1] - rect.left) > 0.25 ||
              Math.abs(d[2] - (rect.top + sy)) > 0.25 ||
              Math.abs(d[3] - rect.width) > 0.25
            ) {
              redraw = true;
              break;
            }
          }
        }
      }
      if (!redraw) return;

      pilesChanged = false;
      gazeMoved = false;
      pilesDrawnAt = now;
      drawnBoxes = visible.map(({ el, rect }) => [el, rect.left, rect.top + sy, rect.width]);

      ctx = pileCtx;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, pileCanvas.width, pileCanvas.height);
      // Viewport y (as read with the rects) to canvas y.
      ctx.setTransform(dpr, 0, 0, dpr, 0, (sy - pileTop) * dpr);
      ctx.fillStyle = SNOW;
      ctx.globalAlpha = 1;
      ctx.beginPath();
      for (const { rect, pile } of visible) tracePile(rect, pile);
      ctx.fill();

      if (stacks.length || hint) {
        const byEl = new Map(visible.map((v) => [v.el, v]));
        for (const stack of stacks) {
          const entry = byEl.get(stack.el);
          if (entry) drawSnowman(stack, entry.rect);
        }
        drawHint(byEl);
      }
      ctx.globalAlpha = 1;
      ctx = fixedCtx;
    };

    const frame = (now) => {
      // Without GPU compositing every repaint is costly: settle for ~30fps.
      if (lowPower && last && now - last < 30) {
        rafId = requestAnimationFrame(frame);
        return;
      }
      // Normalise to ~60fps steps so speed is the same on 120Hz screens.
      const dt = last ? Math.min((now - last) / 16.67, 3) : 1;
      last = now;
      const t = now / 1000;

      const visible = collectVisible();
      lastVisible = visible;

      for (const f of flakes) {
        const prevY = f.y;
        f.y += f.speed * dt;
        f.x += (f.drift + Math.sin(t * f.sway + f.phase) * 0.35) * dt;

        let landed = false;
        if (f.depth >= LAND_DEPTH) {
          for (const entry of visible) {
            const { rect, pile } = entry;
            if (f.x < rect.left || f.x > rect.right) continue;
            const surface = surfaceAt(entry, f.x);
            if (prevY <= surface && f.y >= surface - 1) {
              deposit(pile, f.x - rect.left, f.r * 1.1);
              landed = true;
              break;
            }
          }
        }

        if (landed || f.y - f.r > height) Object.assign(f, createFlake(width, height, false));
        if (f.x < -5) f.x = width + 5;
        else if (f.x > width + 5) f.x = -5;
      }

      // Snowmen live on their box; a box that left the page (navigation) takes them along.
      if (stacks.length) {
        stacks = stacks.filter((s) => s.el.isConnected);
        for (const s of stacks) {
          for (const p of s.parts) if (p.pop > 0) p.pop -= dt;
          // An occasional blink.
          if (!s.blinkAt || now > s.blinkAt + 150) s.blinkAt = now + 2500 + Math.random() * 4500;
          const blinking = s.parts.length >= 2 && now >= s.blinkAt;
          if (blinking !== Boolean(s.blinking)) {
            s.blinking = blinking;
            pilesChanged = true;
          }
        }
      }
      if (hint && (hint.life -= dt) <= 0) hint = null;

      const byEl = ball && stacks.length ? new Map(visible.map((v) => [v.el, v])) : null;
      updateBall(visible, byEl, dt);
      updateBits(visible, dt);
      updateProps(dt);
      if (stacks.length) updateGaze(visible, dt);
      updateHeaps();
      for (const { pile } of visible) settle(pile, dt);

      if (ball?.held) {
        setCursor('grabbing');
        if (cursorHint) cursorHint.life = Math.min(cursorHint.life, 12); // got it: fade out
      } else {
        const hit = pointer.x >= 0 && pileAt(pointer.x, pointer.y, visible);
        const grabbable =
          (hit && hit.h > GRAB_PILE) || (pointer.x >= 0 && stackAt(pointer.x, pointer.y, visible));
        setCursor(grabbable ? 'grab' : '');
        // Resting on snow for a moment (the first time ever): say what it does.
        if (!grabHinted) {
          grabHover = grabbable ? grabHover + dt : 0;
          if (grabHover > 27) {
            grabHinted = true;
            if (firstTime('grab')) cursorHint = { text: hintText('grab'), life: 220 };
          }
        }
      }
      if (cursorHint && (cursorHint.life -= dt) <= 0) cursorHint = null;

      renderPiles(visible, now);
      // During a Lenis smooth scroll its scroll event repaints this frame anyway.
      if (lenisRef.current?.isScrolling !== 'smooth') render(visible, now);
      rafId = requestAnimationFrame(frame);
    };

    // Lenis applies its smooth scroll in its own rAF, which can run after ours.
    // Redrawing on its scroll event keeps piles glued to their boxes.
    redrawRef.current = () => {
      if (rafId) render(collectVisible());
    };

    // --- Pointer input (mouse / pen; touch keeps scrolling the page) ---------

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      const t = performance.now();
      pointer.history.push({ x: e.clientX, y: e.clientY, t });
      while (pointer.history.length && t - pointer.history[0].t > 90) pointer.history.shift();
    };

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch' || e.button !== 0 || ball) return;
      // The top ball of a snowman comes off in your hand.
      const stack = stackAt(e.clientX, e.clientY, lastVisible);
      if (stack) {
        grabHinted = true;
        e.preventDefault();
        onPointerMove(e);
        const { r, seed, rot } = stack.parts.pop();
        if (!stack.parts.length) stacks = stacks.filter((s) => s !== stack);
        if (hint?.stack === stack) hint = null;
        ball = { x: e.clientX, y: e.clientY, vx: 0, vy: 0, r, seed, rot, held: true, rest: 0 };
        return;
      }
      const hit = pileAt(e.clientX, e.clientY, lastVisible);
      if (!hit || hit.h <= GRAB_PILE) return;
      grabHinted = true; // already knows how: no hint needed
      e.preventDefault(); // no text selection / focus while packing snow
      onPointerMove(e);
      const area = scoop(hit.entry.pile, e.clientX - hit.entry.rect.left, 8, 3);
      ball = {
        x: e.clientX,
        y: e.clientY,
        vx: 0,
        vy: 0,
        r: Math.max(3, Math.sqrt((area * 2.4) / Math.PI)),
        seed: Math.random() * 100,
        rot: 0,
        held: true,
        rest: 0,
      };
    };

    const onPointerUp = (e) => {
      if (!ball?.held) return;
      onPointerMove(e);
      const h = pointer.history;
      let vx = 0;
      let vy = 0;
      if (h.length > 1) {
        const a = h[0];
        const b = h[h.length - 1];
        const frames = Math.max(1, (b.t - a.t) / 16.67);
        vx = (b.x - a.x) / frames;
        vy = (b.y - a.y) / frames;
      }
      const speed = Math.hypot(vx, vy);
      if (speed > MAX_THROW) {
        vx = (vx / speed) * MAX_THROW;
        vy = (vy / speed) * MAX_THROW;
      }

      suppressClickUntil = performance.now() + 120;
      if (ball.r < BALL_MIN_R) {
        burst(ball.x, ball.y, ball.r);
        ball = null;
        return;
      }
      Object.assign(ball, { held: false, vx, vy, rest: 0 });
    };

    const onClickCapture = (e) => {
      if (performance.now() < suppressClickUntil) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const start = () => {
      if (rafId) return;
      last = 0;
      rafId = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else if (begun) start();
    };

    // Start once the page has settled: the 3D lanyard's setup blocks the main
    // thread for a moment, and falling snow would visibly freeze through it.
    let begun = false;
    let cancelHeroWait = () => {};
    const begin = () => {
      if (begun) return;
      begun = true;
      window.clearTimeout(beginTimer);
      cancelHeroWait();
      fadeStart = performance.now();
      resize();
      start();
    };
    const beginTimer = window.setTimeout(begin, 5000); // never wait forever
    const hasIdle = typeof window.requestIdleCallback === 'function';
    const idle = (fn, opts) => (hasIdle ? window.requestIdleCallback(fn, opts) : window.setTimeout(fn, 200));
    const cancelIdle = (id) => (hasIdle ? window.cancelIdleCallback(id) : window.clearTimeout(id));
    // By the time the browser is idle, the home page has said whether it is loading the 3D card.
    const idleHandle = idle(() => {
      cancelHeroWait = whenHeroReady(begin);
    }, { timeout: 1500 });
    // Pages are lazy-loaded and change on navigation: look for boxes again now and then.
    const ledgeTimer = window.setInterval(() => {
      if (!begun) return;
      refreshLedges();
      placeDemo(lastVisible, performance.now());
    }, 1500);
    const onResize = () => begun && resize();
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('click', onClickCapture, true);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      redrawRef.current = null;
      stop();
      setCursor('');
      window.clearInterval(ledgeTimer);
      demoTimers.forEach((id) => window.clearTimeout(id));
      window.clearTimeout(beginTimer);
      cancelIdle(idleHandle);
      cancelHeroWait();
      pileLayer.remove();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('click', onClickCapture, true);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
