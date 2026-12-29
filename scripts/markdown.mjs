import { readFileSync } from 'node:fs';
import path from 'node:path';

// Turns the small Markdown subset used by src/content/blog into HTML at build time, so no
// parser ships to the browser. Anything it doesn't know fails the build instead of leaking through.

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function inline(text) {
  return text
    .split(/(`[^`]+`)/)
    .map((part) =>
      /^`[^`]+`$/.test(part)
        ? `<code>${escapeHtml(part.slice(1, -1))}</code>`
        : escapeHtml(part)
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+|\/[^)\s]*)\)/g, (_, label, href) =>
              href.startsWith('/')
                ? `<a href="${href}">${label}</a>`
                : `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`
            )
    )
    .join('');
}

/** Pixel size of a WebP in public/, so the page keeps the image's place while it loads. */
function webpSize(src) {
  const file = readFileSync(path.join(process.cwd(), 'public', src));
  switch (file.toString('latin1', 12, 16)) {
    case 'VP8 ':
      return [file.readUInt16LE(26) & 0x3fff, file.readUInt16LE(28) & 0x3fff];
    case 'VP8L': {
      const bits = file.readUInt32LE(21);
      return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
    }
    case 'VP8X':
      return [file.readUIntLE(24, 3) + 1, file.readUIntLE(27, 3) + 1];
    default:
      throw new Error(`${src} is not a WebP image`);
  }
}

// ![what the image shows](/img/blog/name.webp "Optional caption")
const FIGURE = /^!\[([^\]]+)\]\((\/img\/[^)\s]+\.webp)(?: "(.+)")?\)$/;

function figure([, alt, src, caption]) {
  const [width, height] = webpSize(src);
  const img = `<img src="${src}" alt="${escapeHtml(alt)}" width="${width}" height="${height}" loading="lazy" decoding="async">`;
  return `<figure>${img}${caption ? `<figcaption>${inline(caption)}</figcaption>` : ''}</figure>`;
}

const LIST = { ul: /^- (.+)$/, ol: /^\d+\. (.+)$/ };

export function renderMarkdown(source, name = 'markdown') {
  const lines = source.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }

    if (line.startsWith('```')) {
      const start = i;
      const code = [];
      while (++i < lines.length && lines[i] !== '```') code.push(lines[i]);
      if (i === lines.length) throw new Error(`${name}:${start + 1} code block is never closed`);
      i++;
      // Focusable so a wide block can be scrolled with the keyboard.
      out.push(`<pre tabindex="0"><code>${escapeHtml(code.join('\n'))}</code></pre>`);
      continue;
    }

    const heading = /^(#{2,3}) (.+)$/.exec(line);
    if (heading) {
      const tag = `h${heading[1].length}`;
      out.push(`<${tag}>${inline(heading[2])}</${tag}>`);
      i++;
      continue;
    }

    const image = FIGURE.exec(line);
    if (image) {
      out.push(figure(image));
      i++;
      continue;
    }

    const list = Object.keys(LIST).find((tag) => LIST[tag].test(line));
    if (list) {
      const items = [];
      for (let m; i < lines.length && (m = LIST[list].exec(lines[i])); i++) {
        items.push(`<li>${inline(m[1])}</li>`);
      }
      out.push(`<${list}>${items.join('')}</${list}>`);
      continue;
    }

    if (/^(#|>|\||!\[|\s|[*+] |---)/.test(line)) {
      throw new Error(
        `${name}:${i + 1} unsupported Markdown: "${line.trim().slice(0, 40)}". ` +
          'Use ##/### headings, paragraphs, flat lists, code blocks, **bold**, `code`, links and ' +
          '![alt](/img/blog/name.webp "caption"); the title lives in blogData.js.'
      );
    }

    const paragraph = [];
    while (i < lines.length && lines[i].trim() && !/^(```|#{2,3} |!\[|- |\d+\. )/.test(lines[i])) {
      paragraph.push(lines[i++].trim());
    }
    out.push(`<p>${inline(paragraph.join(' '))}</p>`);
  }

  return out.join('\n');
}

/** Lets the app `import html from './post.md'`. */
export function markdownPlugin() {
  return {
    name: 'blog-markdown',
    enforce: 'pre',
    transform(code, id) {
      if (!id.endsWith('.md')) return null;
      return {
        code: `export default ${JSON.stringify(renderMarkdown(code, id.split('/').pop()))};`,
        map: null,
        moduleType: 'js',
      };
    },
  };
}
