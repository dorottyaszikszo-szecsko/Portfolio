import collectionsData from '../collections.json';
import type { Page } from '../routes';

export type CollectionId = Extract<
  Page,
  'everyday-moments' | 'bookstagram' | 'made-by-me' | 'marketing-events'
>;

export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
};

export type Collection = {
  id: CollectionId;
  title: string;
  description: string;
  tone: string;
  images: GalleryImage[];
};

export const collections: Collection[] = collectionsData as Collection[];
