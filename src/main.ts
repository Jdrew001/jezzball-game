import { Game } from './Game';

class GameLoop {
  private game: Game;
  private lastTime: number;
  private animationId: number | null;

  constructor(canvas: HTMLCanvasElement) {
    this.game = new Game(canvas);
    this.lastTime = 0;
    this.animationId = null;
  }

  start(): void {
    this.lastTime = performance.now();
    this.loop();
  }

  loop = (): void => {
    const currentTime = performance.now();
    const deltaTime = currentTime - this.lastTime;
    this.lastTime = currentTime;

    this.game.update();
    this.game.render();

    this.animationId = requestAnimationFrame(this.loop);
  };

  stop(): void {
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  
  if (!canvas) {
    console.error('Canvas element not found!');
    return;
  }

  const gameLoop = new GameLoop(canvas);
  gameLoop.start();
});
