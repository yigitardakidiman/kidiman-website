import { STEP } from './constants';

export const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export const parseColor = (() => {
  let context = null;
  const cache = new Map();
  return (value) => {
    const key = String(value);
    if (cache.has(key)) return cache.get(key);
    let rgb = [61, 139, 255];
    if (/^#[0-9a-fA-F]{6}$/.test(key)) {
      const n = parseInt(key.slice(1), 16);
      rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    } else if (typeof document !== 'undefined') {
      context ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      if (context) {
        context.clearRect(0, 0, 1, 1);
        context.fillStyle = '#3d8bff';
        context.fillStyle = key;
        context.fillRect(0, 0, 1, 1);
        rgb = Array.from(context.getImageData(0, 0, 1, 1).data.slice(0, 3));
      }
    }
    cache.set(key, rgb);
    return rgb;
  };
})();

export const mixRgb = (rgb, target, amount) =>
  rgb.map((channel, i) => Math.round(channel + (target[i] - channel) * amount));

export const rgbString = (rgb) => `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;

export const luma = (rgb) => (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;

export const multiply = (a, b) => {
  const out = new Array(16);
  for (let col = 0; col < 4; col++) {
    for (let row = 0; row < 4; row++) {
      out[col * 4 + row] =
        a[row] * b[col * 4] +
        a[4 + row] * b[col * 4 + 1] +
        a[8 + row] * b[col * 4 + 2] +
        a[12 + row] * b[col * 4 + 3];
    }
  }
  return out;
};

export const chain = (...list) => list.reduce(multiply);
export const move = (x, y, z = 0) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
export const stretch = (x, y) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];

export const turnX = (degrees) => {
  const r = (degrees * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1];
};

export const turnY = (degrees) => {
  const r = (degrees * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1];
};

export const turnZ = (degrees) => {
  const r = (degrees * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
};

export const toCss = (m) =>
  `matrix3d(${m.map((v) => (Math.abs(v) < 1e-7 ? 0 : Number(v.toFixed(6)))).join(', ')})`;

export const createSpring = (value) => ({ value, velocity: 0 });

export const integrateSpring = (item, target, omega, zeta, dt) => {
  const k = omega * omega;
  const d = 2 * zeta * omega;
  const steps = Math.max(1, Math.ceil(dt / STEP));
  const step = dt / steps;
  for (let i = 0; i < steps; i++) {
    item.velocity += (k * (target - item.value) - d * item.velocity) * step;
    item.value += item.velocity * step;
  }
  return Math.abs(target - item.value) > 0.01 || Math.abs(item.velocity) > 0.01;
};

export const snapSpring = (item, value) => {
  item.value = value;
  item.velocity = 0;
};

export const velocityOf = (samples) => {
  if (samples.length < 2) return [0, 0];
  const first = samples[0];
  const last = samples[samples.length - 1];
  const span = Math.max(0.016, (last[0] - first[0]) / 1000);
  return [(last[1] - first[1]) / span, (last[2] - first[2]) / span];
};
