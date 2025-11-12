import { LevelConfig } from './types';

// Canvas dimensions
export const CANVAS_WIDTH = 800;
export const CANVAS_HEIGHT = 600;

// Game area dimensions (with padding)
export const GAME_AREA_PADDING = 40;
export const GAME_AREA_X = GAME_AREA_PADDING;
export const GAME_AREA_Y = GAME_AREA_PADDING;
export const GAME_AREA_WIDTH = CANVAS_WIDTH - (GAME_AREA_PADDING * 2);
export const GAME_AREA_HEIGHT = CANVAS_HEIGHT - (GAME_AREA_PADDING * 2);

// Ball properties
export const BALL_RADIUS = 8;

// Wall properties
export const WALL_THICKNESS = 3;
export const WALL_BUILD_SPEED = 5;

// Game properties
export const INITIAL_LIVES = 5;
export const PERCENTAGE_TO_WIN = 75;

// Colors
export const COLORS = {
  background: '#000000',
  gameAreaBorder: '#ffffff',
  ball: '#ff0000',
  wallBuilding: '#ffff00',
  wallComplete: '#0066ff',
  text: '#ffffff',
  uiText: '#00ff00',
  uiValue: '#ffff00'
};

// Level configurations
export const LEVEL_CONFIGS: LevelConfig[] = [
  { level: 1, ballCount: 1, ballSpeed: 2 },
  { level: 2, ballCount: 2, ballSpeed: 2 },
  { level: 3, ballCount: 3, ballSpeed: 2.5 },
  { level: 4, ballCount: 3, ballSpeed: 3 },
  { level: 5, ballCount: 4, ballSpeed: 3 },
  { level: 6, ballCount: 4, ballSpeed: 3.5 },
  { level: 7, ballCount: 5, ballSpeed: 3.5 },
  { level: 8, ballCount: 5, ballSpeed: 4 }
];
