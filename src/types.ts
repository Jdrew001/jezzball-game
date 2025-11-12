// Game state enum
export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  LEVEL_COMPLETE = 'LEVEL_COMPLETE',
  GAME_OVER = 'GAME_OVER'
}

// Wall direction enum
export enum WallDirection {
  HORIZONTAL = 'HORIZONTAL',
  VERTICAL = 'VERTICAL'
}

// Wall state enum
export enum WallState {
  BUILDING = 'BUILDING',
  COMPLETE = 'COMPLETE'
}

// Point interface
export interface Point {
  x: number;
  y: number;
}

// Velocity interface
export interface Velocity {
  x: number;
  y: number;
}

// Rectangle interface
export interface Rectangle {
  x: number;
  y: number;
  width: number;
  height: number;
}

// Game data interface
export interface GameData {
  score: number;
  level: number;
  lives: number;
  percentageFilled: number;
}

// Level configuration interface
export interface LevelConfig {
  level: number;
  ballCount: number;
  ballSpeed: number;
}
