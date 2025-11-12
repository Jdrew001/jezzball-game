import { Rectangle } from './types';
import { Ball } from './Ball';
import { Wall } from './Wall';

export class Physics {
  // Check if two rectangles collide (AABB collision)
  static checkRectangleCollision(rect1: Rectangle, rect2: Rectangle): boolean {
    return (
      rect1.x < rect2.x + rect2.width &&
      rect1.x + rect1.width > rect2.x &&
      rect1.y < rect2.y + rect2.height &&
      rect1.y + rect1.height > rect2.y
    );
  }

  // Check if a ball collides with a wall
  static checkBallWallCollision(ball: Ball, wall: Wall): boolean {
    return this.checkCircleRectangleCollision(
      { x: ball.x, y: ball.y },
      ball.radius,
      wall.getBounds()
    );
  }

  // Check if a circle collides with a rectangle
  static checkCircleRectangleCollision(
    center: { x: number; y: number },
    radius: number,
    rect: Rectangle
  ): boolean {
    // Find the closest point on the rectangle to the circle center
    const closestX = Math.max(rect.x, Math.min(center.x, rect.x + rect.width));
    const closestY = Math.max(rect.y, Math.min(center.y, rect.y + rect.height));

    // Calculate distance between circle center and closest point
    const distanceX = center.x - closestX;
    const distanceY = center.y - closestY;
    const distanceSquared = distanceX * distanceX + distanceY * distanceY;

    return distanceSquared < radius * radius;
  }

  // Check if a ball is inside a rectangle
  static checkBallInRectangle(ball: Ball, rect: Rectangle): boolean {
    return (
      ball.x >= rect.x &&
      ball.x <= rect.x + rect.width &&
      ball.y >= rect.y &&
      ball.y <= rect.y + rect.height
    );
  }
}
