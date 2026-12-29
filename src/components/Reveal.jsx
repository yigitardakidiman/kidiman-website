import { motion } from 'motion/react';

// Everything above the bottom edge of the screen counts as seen, so jumping
// down the page never leaves hidden blocks behind.
const VIEWPORT = { once: true, margin: '100000px 0px -8% 0px' };

/** Fades its content in from just below the first time it is scrolled into view. */
export default function Reveal({ as = 'div', delay = 0, children, ...props }) {
  const Tag = motion[as];
  return (
    <Tag
      data-reveal=""
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.4, delay }}
      {...props}
    >
      {children}
    </Tag>
  );
}
