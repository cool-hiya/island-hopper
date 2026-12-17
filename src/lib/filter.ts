import type { Category } from '../data/destinations';

/** The chosen destination type, or 'All'. Lives only while the page is open. */
export type Filter = 'All' | Category;

export const FILTERS: readonly Filter[] = ['All', 'City', 'Coast', 'History', 'Mountains'];
