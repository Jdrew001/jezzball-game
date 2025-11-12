import { Velocity, Rectangle } from './types';
import { BALL_RADIUS, COLORS, GAME_AREA_X, GAME_AREA_Y, GAME_AREA_WIDTH, GAME_AREA_HEIGHT } from './constants';

export class Ball {
  x: number;
  y: number;
  velocity: Velocity;
  radius: number;
  color: string;

  constructor(x: number, y: number, velocity: Velocity) {
    this.x = x;
    this.y = y;
    this.velocity = velocity;
    this.radius = BALL_RADIUS;
    this.color = COLORS.ball;
  }

  update(): void {
    this.x += this.velocity.x;
    this.y += this.velocity.y;
    this.checkBoundaryCollision();
  }

  bounceOffVerticalWall(): void {
    this.velocity.x = -this.velocity.x;
  }

  bounceOffHorizontalWall(): void {
    this.velocity.y = -this.velocity.y;
  }

  checkBoundaryCollision(): void {
    const minX = GAME_AREA_X + this.radius;
    const maxX = GAME_AREA_X + GAME_AREA_WIDTH - this.radius;
    const minY = GAME_AREA_Y + this.radius;
    const maxY = GAME_AREA_Y + GAME_AREA_HEIGHT - this.radius;

    if (this.x <= minX || this.x >= maxX) {
      this.velocity.x = -this.velocity.x;
      this.x = this.x <= minX ? minX : maxX;
    }

    if (this.y <= minY || this.y >= maxY) {
      this.velocity.y = -this.velocity.y;
      this.y = this.y <= minY ? minY : maxY;
    }
  }

  getBounds(): Rectangle {
    return {
      x: this.x - this.radius,
      y: this.y - this.radius,
      width: this.radius * 2,
      height: this.radius * 2
    };
  }
}
