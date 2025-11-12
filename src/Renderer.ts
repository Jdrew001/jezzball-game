import { GameState, GameData } from './types';
import { Ball } from './Ball';
import { Wall } from './Wall';
import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  GAME_AREA_X,
  GAME_AREA_Y,
  GAME_AREA_WIDTH,
  GAME_AREA_HEIGHT,
  COLORS
} from './constants';

export class Renderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not get canvas context');
    }
    this.ctx = ctx;
  }

  clear(): void {
    this.ctx.fillStyle = COLORS.background;
    this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  }

  drawGameArea(): void {
    this.ctx.strokeStyle = COLORS.gameAreaBorder;
    this.ctx.lineWidth = 2;
    this.ctx.strokeRect(GAME_AREA_X, GAME_AREA_Y, GAME_AREA_WIDTH, GAME_AREA_HEIGHT);
  }

  drawBall(ball: Ball): void {
    this.ctx.fillStyle = ball.color;
    this.ctx.beginPath();
    this.ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    this.ctx.fill();
  }

  drawWall(wall: Wall): void {
    const bounds = wall.getBounds();
    this.ctx.fillStyle = wall.getColor();
    this.ctx.fillRect(bounds.x, bounds.y, bounds.width, bounds.height);
  }

  drawText(text: string, x: number, y: number, fontSize: number = 20, color: string = COLORS.text): void {
    this.ctx.fillStyle = color;
    this.ctx.font = `${fontSize}px 'Courier New', monospace`;
    this.ctx.textAlign = 'center';
    this.ctx.fillText(text, x, y);
  }

  drawMenuScreen(): void {
    this.clear();
    
    this.drawText('JEZZBALL', CANVAS_WIDTH / 2, 150, 48);
    this.drawText('A Classic Arcade Game', CANVAS_WIDTH / 2, 200, 20);
    
    this.drawText('HOW TO PLAY:', CANVAS_WIDTH / 2, 280, 24);
    this.drawText('Click to build walls and trap the balls', CANVAS_WIDTH / 2, 320, 16);
    this.drawText('Fill 75% of the area to advance', CANVAS_WIDTH / 2, 350, 16);
    this.drawText("Don't let balls hit walls while building!", CANVAS_WIDTH / 2, 380, 16);
    
    this.drawText('CONTROLS:', CANVAS_WIDTH / 2, 440, 24);
    this.drawText('SPACE - Start Game / Resume / Next Level', CANVAS_WIDTH / 2, 480, 16);
    this.drawText('ESC - Pause / Unpause', CANVAS_WIDTH / 2, 510, 16);
    this.drawText('MOUSE - Click to build walls', CANVAS_WIDTH / 2, 540, 16);
  }

  drawPauseScreen(): void {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    this.drawText('PAUSED', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 20, 48);
    this.drawText('Press SPACE or ESC to resume', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 40, 20);
  }

  drawGameOverScreen(gameData: GameData): void {
    this.clear();
    
    this.drawText('GAME OVER', CANVAS_WIDTH / 2, 200, 48);
    this.drawText(`Final Score: ${gameData.score}`, CANVAS_WIDTH / 2, 280, 24);
    this.drawText(`Level Reached: ${gameData.level}`, CANVAS_WIDTH / 2, 320, 24);
    this.drawText('Press SPACE to restart', CANVAS_WIDTH / 2, 400, 20);
  }

  drawLevelCompleteScreen(gameData: GameData): void {
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    
    this.drawText('LEVEL COMPLETE!', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 - 60, 48);
    this.drawText(`Score: ${gameData.score}`, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, 24);
    this.drawText(`Area Filled: ${gameData.percentageFilled.toFixed(1)}%`, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 40, 24);
    this.drawText('Press SPACE for next level', CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2 + 100, 20);
  }

  updateUI(gameData: GameData): void {
    const scoreElement = document.getElementById('score');
    const levelElement = document.getElementById('level');
    const livesElement = document.getElementById('lives');
    const percentageElement = document.getElementById('percentage');

    if (scoreElement) scoreElement.textContent = gameData.score.toString();
    if (levelElement) levelElement.textContent = gameData.level.toString();
    if (livesElement) livesElement.textContent = gameData.lives.toString();
    if (percentageElement) percentageElement.textContent = `${gameData.percentageFilled.toFixed(1)}%`;
  }
}
