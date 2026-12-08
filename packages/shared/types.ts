import { ComponentType } from 'react';

export type CategoryKey =
  | 'react' | 'js' | 'css' | 'svg' | 'vector'
  | 'canvas' | 'scroll' | 'physics' | 'text' | 'data' | 'native';

export interface DemoDef {
  id: string;
  title: string;
  description: string;
  component: ComponentType;
}

export interface DemoModule {
  /** Display name shown in UI, may contain spaces and punctuation (e.g. "Framer Motion", "Anime.js"). */
  library: string;
  /** URL/path slug matching the demo package directory name (e.g. "framer-motion", "animejs"). */
  slug: string;
  category: CategoryKey;
  description: string;
  docsUrl: string;
  githubUrl: string;
  demos: DemoDef[];
}

export interface CategoryDef {
  key: CategoryKey;
  label: string;
  order: number;
}
