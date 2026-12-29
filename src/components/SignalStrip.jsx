// "Yiğit Arda Kıdıman" in binary, drawn as a square wave. Same pattern as the project covers.
const BIT = 14;
const ROW = 28;
const HIGH = 14;
const ROWS = 5;
const SHIFT = 37;

const bits = [...new TextEncoder().encode('Yiğit Arda Kıdıman')]
  .map((byte) => byte.toString(2).padStart(8, '0'))
  .join('');
const width = bits.length * BIT;

function wave(row) {
  const levelAt = (i) => bits[(i + row * SHIFT) % bits.length] === '1';
  const y = (i) => row * ROW + 7 + (levelAt(i) ? 0 : HIGH);
  let d = `M0 ${y(bits.length - 1)}`;
  for (let i = 0; i < bits.length; i += 1) d += `V${y(i)}H${(i + 1) * BIT}`;
  return d;
}

const path = Array.from({ length: ROWS }, (_, row) => wave(row)).join('');

export default function SignalStrip() {
  return (
    <svg
      aria-hidden="true"
      width="100%"
      height={ROWS * ROW}
      className="block text-brand [mask-image:linear-gradient(to_bottom,transparent,black)]"
    >
      <defs>
        <pattern id="signal-strip" width={width} height={ROWS * ROW} patternUnits="userSpaceOnUse">
          <path d={path} fill="none" stroke="currentColor" strokeWidth="2" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#signal-strip)" />
    </svg>
  );
}
