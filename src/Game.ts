import { GameState, GameData, Point, WallDirection } from './types';
import { Ball } from './Ball';
import { Wall } from './Wall';
import { Physics } from './Physics';
import { Renderer } from './Renderer';
import { InputHandler } from './InputHandler';
import {
  GAME_AREA_X,
  GAME_AREA_Y,
  GAME_AREA_WIDTH,
  GAME_AREA_HEIGHT,
  INITIAL_LIVES,
  PERCENTAGE_TO_WIN,
  LEVEL_CONFIGS
} from './constants';

export class Game {
  private state: GameState;
  private gameData: GameData;
  private balls: Ball[];
  private walls: Wall[];
  private currentWall: Wall | null;
  private renderer: Renderer;
  private inputHandler: InputHandler;

  constructor(canvas: HTMLCanvasElement) {
    this.state = GameState.MENU;
    this.gameData = {
      score: 0,
      level: 1,
      lives: INITIAL_LIVES,
      percentageFilled: 0
    };
    this.balls = [];
    this.walls = [];
    this.currentWall = null;
    this.renderer = new Renderer(canvas);
    this.inputHandler = new InputHandler(canvas);

    this.setupInputHandlers();
  }

  private setupInputHandlers(): void {
    this.inputHandler.setKeyDownHandler((key: string) => {
      if (key === ' ' || key === 'Spacebar') {
        this.handleSpaceKey();
      } else if (key === 'Escape') {
        this.handleEscapeKey();
      }
    });

    this.inputHandler.setMouseDownHandler((point: Point) => {
      this.handleMouseDown(point);
    });
  }

  private handleSpaceKey(): void {
    switch (this.state) {
      case GameState.MENU:
        this.startGame();
        break;
      case GameState.PAUSED:
        this.resumeGame();
        break;
      case GameState.LEVEL_COMPLETE:
        this.nextLevel();
        break;
      case GameState.GAME_OVER:
        this.resetGame();
        break;
    }
  }

  private handleEscapeKey(): void {
    if (this.state === GameState.PLAYING) {
      this.pauseGame();
    } else if (this.state === GameState.PAUSED) {
      this.resumeGame();
    }
  }

  private handleMouseDown(point: Point): void {
    if (this.state !== GameState.PLAYING || this.currentWall) {
      return;
    }

    // Check if click is within game area
    if (
      point.x < GAME_AREA_X ||
      point.x > GAME_AREA_X + GAME_AREA_WIDTH ||
      point.y < GAME_AREA_Y ||
      point.y > GAME_AREA_Y + GAME_AREA_HEIGHT
    ) {
      return;
    }

    // Determine wall direction based on proximity to edges
    const distanceToLeft = point.x - GAME_AREA_X;
    const distanceToRight = (GAME_AREA_X + GAME_AREA_WIDTH) - point.x;
    const distanceToTop = point.y - GAME_AREA_Y;
    const distanceToBottom = (GAME_AREA_Y + GAME_AREA_HEIGHT) - point.y;

    const minHorizontal = Math.min(distanceToLeft, distanceToRight);
    const minVertical = Math.min(distanceToTop, distanceToBottom);

    let direction: WallDirection;
    let startPoint: Point;
    let maxLength: number;

    if (minHorizontal < minVertical) {
      // Build vertical wall
      direction = WallDirection.VERTICAL;
      startPoint = { x: point.x, y: GAME_AREA_Y };
      maxLength = GAME_AREA_HEIGHT;
    } else {
      // Build horizontal wall
      direction = WallDirection.HORIZONTAL;
      startPoint = { x: GAME_AREA_X, y: point.y };
      maxLength = GAME_AREA_WIDTH;
    }

    this.currentWall = new Wall(direction, startPoint, maxLength);
  }

  startGame(): void {
    this.state = GameState.PLAYING;
    this.gameData = {
      score: 0,
      level: 1,
      lives: INITIAL_LIVES,
      percentageFilled: 0
    };
    this.initializeLevel();
  }

  resetGame(): void {
    this.state = GameState.MENU;
    this.gameData = {
      score: 0,
      level: 1,
      lives: INITIAL_LIVES,
      percentageFilled: 0
    };
    this.balls = [];
    this.walls = [];
    this.currentWall = null;
  }

  pauseGame(): void {
    if (this.state === GameState.PLAYING) {
      this.state = GameState.PAUSED;
    }
  }

  resumeGame(): void {
    if (this.state === GameState.PAUSED) {
      this.state = GameState.PLAYING;
    }
  }

  nextLevel(): void {
    this.gameData.level++;
    this.state = GameState.PLAYING;
    this.initializeLevel();
  }

  private initializeLevel(): void {
    this.balls = [];
    this.walls = [];
    this.currentWall = null;
    this.gameData.percentageFilled = 0;

    // Get level config or use last config if beyond max level
    const levelIndex = Math.min(this.gameData.level - 1, LEVEL_CONFIGS.length - 1);
    const config = LEVEL_CONFIGS[levelIndex];

    // Create balls
    for (let i = 0; i < config.ballCount; i++) {
      const x = GAME_AREA_X + GAME_AREA_WIDTH / 2 + (i - config.ballCount / 2) * 50;
      const y = GAME_AREA_Y + GAME_AREA_HEIGHT / 2;
      const angle = Math.random() * Math.PI * 2;
      const velocity = {
        x: Math.cos(angle) * config.ballSpeed,
        y: Math.sin(angle) * config.ballSpeed
      };
      this.balls.push(new Ball(x, y, velocity));
    }
  }

  update(): void {
    if (this.state !== GameState.PLAYING) {
      return;
    }

    // Update balls
    for (const ball of this.balls) {
      ball.update();

      // Check collision with complete walls
      for (const wall of this.walls) {
        if (wall.isComplete() && Physics.checkBallWallCollision(ball, wall)) {
          const bounds = wall.getBounds();
          if (wall.direction === WallDirection.HORIZONTAL) {
            ball.bounceOffHorizontalWall();
            // Move ball out of collision
            if (ball.y < bounds.y + bounds.height / 2) {
              ball.y = bounds.y - ball.radius;
            } else {
              ball.y = bounds.y + bounds.height + ball.radius;
            }
          } else {
            ball.bounceOffVerticalWall();
            // Move ball out of collision
            if (ball.x < bounds.x + bounds.width / 2) {
              ball.x = bounds.x - ball.radius;
            } else {
              ball.x = bounds.x + bounds.width + ball.radius;
            }
          }
        }
      }
    }

    // Update current wall
    if (this.currentWall) {
      this.currentWall.update();

      // Check collision with balls
      let collision = false;
      for (const ball of this.balls) {
        if (Physics.checkBallWallCollision(ball, this.currentWall)) {
          collision = true;
          break;
        }
      }

      if (collision) {
        // Lose a life
        this.gameData.lives--;
        this.currentWall = null;

        if (this.gameData.lives <= 0) {
          this.state = GameState.GAME_OVER;
        }
      } else if (this.currentWall.isComplete()) {
        // Wall completed successfully
        this.walls.push(this.currentWall);
        this.currentWall = null;
        this.gameData.score += 10;
        this.updatePercentageFilled();
      }
    }

    // Check if level is complete
    if (this.gameData.percentageFilled >= PERCENTAGE_TO_WIN) {
      this.state = GameState.LEVEL_COMPLETE;
    }
  }

  private updatePercentageFilled(): void {
    // Simple calculation: count wall area
    let totalWallArea = 0;
    for (const wall of this.walls) {
      const bounds = wall.getBounds();
      totalWallArea += bounds.width * bounds.height;
    }

    const totalArea = GAME_AREA_WIDTH * GAME_AREA_HEIGHT;
    this.gameData.percentageFilled = (totalWallArea / totalArea) * 100;
  }

  render(): void {
    switch (this.state) {
      case GameState.MENU:
        this.renderer.drawMenuScreen();
        break;

      case GameState.PLAYING:
        this.renderer.clear();
        this.renderer.drawGameArea();

        // Draw complete walls
        for (const wall of this.walls) {
          this.renderer.drawWall(wall);
        }

        // Draw current wall
        if (this.currentWall) {
          this.renderer.drawWall(this.currentWall);
        }

        // Draw balls
        for (const ball of this.balls) {
          this.renderer.drawBall(ball);
        }

        this.renderer.updateUI(this.gameData);
        break;

      case GameState.PAUSED:
        this.renderer.clear();
        this.renderer.drawGameArea();

        // Draw complete walls
        for (const wall of this.walls) {
          this.renderer.drawWall(wall);
        }

        // Draw balls
        for (const ball of this.balls) {
          this.renderer.drawBall(ball);
        }

        this.renderer.drawPauseScreen();
        this.renderer.updateUI(this.gameData);
        break;

      case GameState.LEVEL_COMPLETE:
        this.renderer.clear();
        this.renderer.drawGameArea();

        // Draw complete walls
        for (const wall of this.walls) {
          this.renderer.drawWall(wall);
        }

        // Draw balls
        for (const ball of this.balls) {
          this.renderer.drawBall(ball);
        }

        this.renderer.drawLevelCompleteScreen(this.gameData);
        this.renderer.updateUI(this.gameData);
        break;

      case GameState.GAME_OVER:
        this.renderer.drawGameOverScreen(this.gameData);
        break;
    }
  }
}
