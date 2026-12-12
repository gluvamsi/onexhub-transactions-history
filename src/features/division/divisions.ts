export const DIVISIONS = [
  'Macy’s',
  'Macy’s Backstage',
  'Bloomingdale’s',
  'Bloomingdale’s Outlet',
] as const;

export type Division = (typeof DIVISIONS)[number];

export const DEFAULT_DIVISION: Division = 'Macy’s';
