export const TAU = Math.PI * 2;
export const STEP = 1 / 240;
export const MAX_ITEMS = 6;
export const DEFAULT_ITEMS = [{ title: 'Brand guidelines' }, { title: 'Launch plan' }, { title: 'Moodboard' }];

export const PILE_TURN = [0.5, -1.1, 1.5, -0.7, 1.2, -1.6];
export const BOOK_REST = [
  { x: 0.14, y: -0.004, r: 1.4 },
  { x: 0.115, y: 0.008, r: -1.1 },
  { x: 0.09, y: 0, r: 0.6 },
];
export const BOOK_PEEK = [
  { x: 0.27, y: -0.016, r: 4.5 },
  { x: 0.2, y: 0.014, r: 1.2 },
  { x: 0.14, y: 0, r: -1.2 },
];
export const FLAP_REST = [
  { x: 0.16, rise: 0, r: 3 },
  { x: -0.17, rise: 0.05, r: -3.5 },
  { x: 0, rise: 0.1, r: 0.5 },
  { x: 0.25, rise: 0.08, r: 5 },
  { x: -0.25, rise: 0.09, r: -5.5 },
  { x: 0.08, rise: 0.12, r: 1.5 },
];
export const SPREAD_TURN = [4, -5, 3, -6, 5, -3];
export const SPREAD_DROP = [0.03, -0.04, 0.05, -0.02, 0.04, -0.05];
export const DROP_TURN = [-6, 4, -3, 7, -5, 3];
export const BOOK_ANGLES = { open: -180, receive: -24, peek: -13, rest: 0 };
export const FLAP_ANGLES = { open: -64, receive: -30, peek: -15, rest: 0 };
export const LAYERS = { out: 50, drag: 80, focus: 90 };
