import * as THREE from 'three';
import { luminance, seeded, toCss } from './constants';

export const paintDefaultFront = (canvas) => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#070709');
  bg.addColorStop(0.5, '#0b0b0e');
  bg.addColorStop(1, '#060608');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  const dotStep = 44;
  for (let x = 92; x < w - 92; x += dotStep) {
    for (let y = 260; y < 820; y += dotStep) {
      ctx.fillRect(x, y, 2, 2);
    }
  }

  const pad = 46;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 36);
  ctx.stroke();

  const headerY = 198;
  ctx.fillStyle = '#a1a1aa';
  ctx.font = '700 22px "JetBrains Mono", "Fira Code", monospace, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('KIDIMAN.COM', pad + 40, headerY);

  const pillW = 166;
  const pillH = 38;
  const pillX = w - pad - 40 - pillW;
  const pillY = headerY - 26;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, 19);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fafafa';
  ctx.beginPath();
  ctx.arc(pillX + 24, pillY + pillH / 2, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#e4e4e7';
  ctx.font = '700 18px monospace, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('DEV // 2026', pillX + 40, pillY + 25);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad + 40, headerY + 34);
  ctx.lineTo(w - pad - 40, headerY + 34);
  ctx.stroke();

  const cx = w / 2;
  const cy = 545;
  const boxSize = 310;
  const half = boxSize / 2;

  const crossDist = half + 32;
  const crossLen = 12;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 2;
  [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ].forEach(([dx, dy]) => {
    const px = cx + dx * crossDist;
    const py = cy + dy * crossDist;
    ctx.beginPath();
    ctx.moveTo(px - crossLen, py);
    ctx.lineTo(px + crossLen, py);
    ctx.moveTo(px, py - crossLen);
    ctx.lineTo(px, py + crossLen);
    ctx.stroke();
  });

  ctx.fillStyle = '#0e0e12';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(cx - half, cy - half, boxSize, boxSize, 32);
  ctx.fill();
  ctx.stroke();

  const innerSize = boxSize - 36;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cx - innerSize / 2, cy - innerSize / 2, innerSize, innerSize, 20);
  ctx.stroke();

  ctx.fillStyle = '#fafafa';
  ctx.font = '900 122px Inter, system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('YK.', cx, cy - 10);

  ctx.fillStyle = '#71717a';
  ctx.font = '700 19px monospace, sans-serif';
  ctx.fillText('JUSTKIDI', cx, cy + 86);

  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#fafafa';
  ctx.font = '900 54px Inter, system-ui, -apple-system, sans-serif';
  ctx.fillText('YİĞİT ARDA KIDIMAN', cx, 885);

  ctx.fillStyle = '#a1a1aa';
  ctx.font = '600 26px "JetBrains Mono", monospace, sans-serif';
  ctx.fillText('SOFTWARE & EMBEDDED ENGINEER', cx, 938);

  const tags = ['C / C++', 'EMBEDDED', 'REACT', 'PYTHON'];
  const tagY = 1002;
  const tagGap = 16;
  ctx.font = '700 20px monospace, sans-serif';
  const tagWidths = tags.map((t) => ctx.measureText(t).width + 40);
  const totalTagsW = tagWidths.reduce((a, b) => a + b, 0) + tagGap * (tags.length - 1);
  let curX = (w - totalTagsW) / 2;

  tags.forEach((tag, idx) => {
    const tw = tagWidths[idx];
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(curX, tagY, tw, 44, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#e4e4e7';
    ctx.textAlign = 'center';
    ctx.fillText(tag, curX + tw / 2, tagY + 29);
    curX += tw + tagGap;
  });

  const footY = 1140;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad + 40, footY);
  ctx.lineTo(w - pad - 40, footY);
  ctx.stroke();

  const rand = seeded(2026);
  const barStart = pad + 40;
  const barEnd = w - pad - 40;
  let bx = barStart;
  ctx.fillStyle = '#d4d4d8';
  while (bx < barEnd) {
    const bw = Math.floor(rand() * 8) + 3;
    const gap = Math.floor(rand() * 7) + 3;
    if (bx + bw <= barEnd) {
      ctx.fillRect(bx, footY + 34, bw, 66);
    }
    bx += bw + gap;
  }

  ctx.fillStyle = '#71717a';
  ctx.font = '700 21px monospace, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('ID // 001-YK', pad + 40, footY + 142);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#a1a1aa';
  ctx.fillText('ANKARA, TR', w - pad - 40, footY + 142);
};

const BACK_THEMES = {
  dark: {
    bg: ['#070709', '#0b0b0e', '#060608'],
    frame: 'rgba(255, 255, 255, 0.16)',
    heading: '#a1a1aa',
    boxFill: 'rgba(255, 255, 255, 0.03)',
    boxStroke: 'rgba(255, 255, 255, 0.15)',
    label: '#71717a',
    value: '#f4f4f5',
    quoteFill: '#0e0e12',
    quoteStroke: 'rgba(255, 255, 255, 0.85)',
    quoteText: '#fafafa',
    footer: '#d4d4d8',
    hint: '#52525b',
  },
  light: {
    bg: ['#f2f2f0', '#ebebe8', '#e4e4e1'],
    frame: 'rgba(17, 17, 20, 0.16)',
    heading: '#52525b',
    boxFill: 'rgba(17, 17, 20, 0.03)',
    boxStroke: 'rgba(17, 17, 20, 0.15)',
    label: '#71717a',
    value: '#111114',
    quoteFill: '#111114',
    quoteStroke: 'rgba(17, 17, 20, 0.9)',
    quoteText: '#fafafa',
    footer: '#27272a',
    hint: '#85858e',
  },
};

export const paintDefaultBack = (canvas, theme = 'dark') => {
  const t = BACK_THEMES[theme] || BACK_THEMES.dark;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, t.bg[0]);
  bg.addColorStop(0.5, t.bg[1]);
  bg.addColorStop(1, t.bg[2]);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const pad = 46;
  ctx.strokeStyle = t.frame;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 36);
  ctx.stroke();

  const cx = w / 2;

  ctx.fillStyle = t.heading;
  ctx.font = '700 23px monospace, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('// DEVELOPER SPECIFICATION //', cx, 228);

  const boxX = pad + 44;
  const boxY = 278;
  const boxW = w - (pad + 44) * 2;
  const boxH = 440;
  ctx.fillStyle = t.boxFill;
  ctx.strokeStyle = t.boxStroke;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 24);
  ctx.fill();
  ctx.stroke();

  const specs = [
    ['HANDLE', 'JustKıdı'],
    ['FOCUS', 'Embedded & Full-Stack'],
    ['HARDWARE', 'STM32 • ESP32 • PCB'],
    ['ORG', 'Volinor Defense & Tech'],
    ['EDU', 'Software Eng. @ OSTIM'],
    ['DOMAIN', 'kidiman.com'],
  ];

  specs.forEach(([label, val], i) => {
    const rowY = boxY + 66 + i * 62;
    ctx.textAlign = 'left';
    ctx.fillStyle = t.label;
    ctx.font = '700 21px monospace, sans-serif';
    ctx.fillText(label, boxX + 36, rowY);

    ctx.textAlign = 'right';
    ctx.fillStyle = t.value;
    ctx.font = '700 23px Inter, system-ui, sans-serif';
    ctx.fillText(val, boxX + boxW - 36, rowY);
  });

  ctx.save();
  ctx.translate(cx, 930);
  ctx.rotate(-0.04);
  ctx.fillStyle = t.quoteFill;
  ctx.strokeStyle = t.quoteStroke;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.roundRect(-340, -64, 680, 128, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = t.quoteText;
  ctx.font = '900 45px Inter, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('“Bug değil, feature.”', 0, 0);
  ctx.restore();

  ctx.fillStyle = t.footer;
  ctx.font = '700 24px monospace, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('VERIFIED DEVELOPER PASS', cx, 1210);

  ctx.fillStyle = t.hint;
  ctx.font = '600 19px monospace, sans-serif';
  ctx.fillText('DRAG TO SWING  •  CLICK TO FLIP', cx, 1262);
};

export const loadImage = (cache, url) => {
  if (!url) return Promise.resolve(null);
  const cached = cache.get(url);
  if (cached) return cached;
  const promise = new Promise((resolve) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.decoding = 'async';
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = url;
  });
  cache.set(url, promise);
  return promise;
};

export const makeCanvasTexture = (canvas, anisotropy) => {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = anisotropy;
  return texture;
};

export const buildGrainTexture = () => {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return new THREE.CanvasTexture(canvas);
  const random = seeded(7);
  const field = Float32Array.from({ length: size * size }, () => random());
  const height = (x, y) => {
    let sum = 0;
    for (let j = -1; j <= 1; j++) {
      for (let i = -1; i <= 1; i++) {
        sum += field[((y + j + size) % size) * size + ((x + i + size) % size)];
      }
    }
    return (sum / 9) * 1.6;
  };
  const image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = height((x - 1 + size) % size, y) - height((x + 1) % size, y);
      const ny = height(x, (y - 1 + size) % size) - height(x, (y + 1) % size);
      const length = Math.hypot(nx, ny, 1);
      const i = (y * size + x) * 4;
      image.data[i] = ((nx / length) * 0.5 + 0.5) * 255;
      image.data[i + 1] = ((ny / length) * 0.5 + 0.5) * 255;
      image.data[i + 2] = ((1 / length) * 0.5 + 0.5) * 255;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(5, 7);
  return texture;
};

export const buildWeaveTexture = () => {
  const size = 128;
  const threads = 8;
  const random = seeded(19);
  const fiber = Float32Array.from({ length: size * size }, () => random());
  const profile = (f) => Math.sqrt(Math.max(0, 1 - 4 * f * f));
  const height = (x, y) => {
    const px = ((x % size) + size) % size;
    const py = ((y % size) + size) % size;
    const u = (px / size) * threads;
    const v = (py / size) * threads;
    const cu = Math.floor(u);
    const cv = Math.floor(v);
    const fu = u - cu - 0.5;
    const fv = v - cv - 0.5;
    const lift = (cu + cv) % 2 === 0;
    const warp = profile(fu) * (0.55 + 0.45 * Math.cos(fv * Math.PI * (lift ? 1 : 0.6)));
    const weft = profile(fv) * (0.55 + 0.45 * Math.cos(fu * Math.PI * (lift ? 0.6 : 1)));
    return (lift ? Math.max(warp, weft * 0.7) : Math.max(weft, warp * 0.7)) + fiber[py * size + px] * 0.08;
  };
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (height(x - 1, y) - height(x + 1, y)) * 1.6;
      const ny = (height(x, y - 1) - height(x, y + 1)) * 1.6;
      const length = Math.hypot(nx, ny, 1);
      const i = (y * size + x) * 4;
      data[i] = ((nx / length) * 0.5 + 0.5) * 255;
      data[i + 1] = ((ny / length) * 0.5 + 0.5) * 255;
      data[i + 2] = ((1 / length) * 0.5 + 0.5) * 255;
      data[i + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
};

const PORTRAIT_INK = 'rgba(17, 17, 20, ';

const paintPaperBase = (ctx, w, h) => {
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#f2f2f0');
  bg.addColorStop(1, '#e4e4e1');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
};

const paintPaperGrain = (ctx, w, h, seed) => {
  const rand = seeded(seed);
  for (let i = 0; i < 26000; i += 1) {
    const x = rand() * w;
    const y = rand() * h;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.06)';
    ctx.fillRect(x, y, 2, 2);
  }
};

const makeSilhouette = (photo, w, h, color) => {
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(w);
  canvas.height = Math.ceil(h);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(photo, 0, 0, w, h);
  ctx.globalCompositeOperation = 'source-in';
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, w, h);
  return canvas;
};

// Light "ID badge" front: paper background, sticker-cut portrait anchored to the bottom edge.
export const paintPortraitFront = (canvas, photo) => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  paintPaperBase(ctx, w, h);

  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.fillStyle = `${PORTRAIT_INK}0.08)`;
  ctx.font = '900 104px Inter, system-ui, -apple-system, sans-serif';
  ctx.fillText('YK.', 64, 176);

  ctx.textAlign = 'right';
  ctx.fillStyle = `${PORTRAIT_INK}0.5)`;
  ctx.font = '600 30px "JetBrains Mono", "Fira Code", monospace, sans-serif';
  ctx.fillText('kidiman.com', w - 64, 160);

  if (photo) {
    const drawW = w * 1.02;
    const drawH = (photo.height / photo.width) * drawW;
    const x = (w - drawW) / 2;
    const y = h - drawH + 6;

    const outline = makeSilhouette(photo, drawW, drawH, '#ffffff');
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.22)';
    ctx.shadowBlur = 36;
    ctx.shadowOffsetY = 6;
    ctx.drawImage(outline, x, y);
    ctx.restore();

    const stroke = 11;
    for (let i = 0; i < 24; i += 1) {
      const a = (i / 24) * Math.PI * 2;
      ctx.drawImage(outline, x + Math.cos(a) * stroke, y + Math.sin(a) * stroke);
    }
    ctx.drawImage(photo, x, y, drawW, drawH);
  }

  paintPaperGrain(ctx, w, h, 7);
};


const drawFitted = (ctx, image, width, height, fit) => {
  const scale = (fit === 'contain' ? Math.min : Math.max)(width / image.width, height / image.height);
  const w = image.width * scale;
  const h = image.height * scale;
  ctx.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
};

export const paintFace = (canvas, image, color, fit, fallbackPainter) => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = toCss(color);
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (image) {
    drawFitted(ctx, image, canvas.width, canvas.height, fit);
  } else if (fallbackPainter) {
    fallbackPainter(canvas);
  }
};

export const paintStrap = (canvas, image, color) => {
  const across = 192;
  const along = image ? Math.max(64, Math.round((image.width / image.height) * across)) : across * 2;
  canvas.width = across;
  canvas.height = along;
  const ctx = canvas.getContext('2d');
  if (!ctx) return along / across;
  ctx.fillStyle = toCss(color);
  ctx.fillRect(0, 0, across, along);
  if (image) {
    ctx.save();
    ctx.translate(across, 0);
    ctx.rotate(Math.PI / 2);
    ctx.drawImage(image, 0, 0, along, across);
    ctx.restore();
    return along / across;
  }
  const ink = luminance(color) > 0.5 ? [0, 0, 0] : [1, 1, 1];
  ctx.fillStyle = toCss(ink, 0.05);
  for (let y = 0; y < along; y += 4) ctx.fillRect(0, y, across, 1);
  ctx.fillStyle = toCss(ink, 0.22);
  for (let y = 0; y < along; y += 14) {
    ctx.fillRect(across * 0.075, y, 2, 8);
    ctx.fillRect(across * 0.925 - 2, y, 2, 8);
  }
  ctx.save();
  ctx.translate(across / 2, along / 2);
  ctx.rotate(Math.PI / 2);
  ctx.fillStyle = toCss(ink, 0.85);
  ctx.font = '900 58px Inter, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('YK.', 0, 0);
  ctx.restore();
  return along / across;
};
