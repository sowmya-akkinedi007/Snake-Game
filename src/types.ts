export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string; // Placeholder for dummy audio
  coverUrl: string; // Neon placeholder image
  duration: number;
}

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export interface Point {
  x: number;
  y: number;
}

export interface GameState {
  snake: Point[];
  food: Point;
  direction: Direction;
  score: number;
  isGameOver: boolean;
  highScore: number;
  speed: number;
}
