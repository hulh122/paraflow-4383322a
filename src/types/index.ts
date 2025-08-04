// Common types for the application
export interface User {
  id: string;
  name: string;
  email: string;
}

// Labubu types
export interface LabubuItem {
  id: string;
  name: string;
  rarity: 'rare' | 'limited' | 'common';
  probability: number;
  image: string;
  description?: string;
}

export interface BoxSeries {
  id: string;
  name: string;
  description: string;
  price: number;
  items: LabubuItem[];
  image: string;
}

// Drawing states
export type DrawingState = 'ready' | 'drawing' | 'result';

export interface DrawingResult {
  item: LabubuItem;
  timestamp: Date;
}