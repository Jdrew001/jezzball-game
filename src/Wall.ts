import { WallDirection, WallState, Point, Rectangle } from './types';
import { WALL_THICKNESS, WALL_BUILD_SPEED, COLORS } from './constants';

export class Wall {
  state: WallState;
  direction: WallDirection;
  startPoint: Point;
  currentLength: number;
  maxLength: number;
  thickness: number;

  constructor(direction: WallDirection, startPoint: Point, maxLength: number) {
    this.state = WallState.BUILDING;
    this.direction = direction;
    this.startPoint = startPoint;
    this.currentLength = 0;
    this.maxLength = maxLength;
    this.thickness = WALL_THICKNESS;
  }

  update(): void {
    if (this.state === WallState.BUILDING) {
      this.currentLength += WALL_BUILD_SPEED;
      if (this.currentLength >= this.maxLength) {
        this.currentLength = this.maxLength;
        this.complete();
      }
    }
  }

  complete(): void {
    this.state = WallState.COMPLETE;
  }

  isBuilding(): boolean {
    return this.state === WallState.BUILDING;
  }

  isComplete(): boolean {
    return this.state === WallState.COMPLETE;
  }

  getBounds(): Rectangle {
    if (this.direction === WallDirection.HORIZONTAL) {
      return {
        x: this.startPoint.x,
        y: this.startPoint.y - this.thickness / 2,
        width: this.currentLength,
        height: this.thickness
      };
    } else {
      return {
        x: this.startPoint.x - this.thickness / 2,
        y: this.startPoint.y,
        width: this.thickness,
        height: this.currentLength
      };
    }
  }

  getColor(): string {
    return this.state === WallState.BUILDING ? COLORS.wallBuilding : COLORS.wallComplete;
  }
}
