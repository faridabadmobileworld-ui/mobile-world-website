import type { Choice, Listing } from '@/lib/commerce/core';

export type CompareItem = Listing & { category: string };

export type ComparisonData = {
  items: CompareItem[];
  choices: Choice[];
  invalid: boolean;
  different: boolean;
  columns: { item: CompareItem; choice: Choice; picture: { src: string; alt: string } }[];
  groups: { id: number; name: string; rows: { key: string; label: string; values: string[] }[] }[];
};
