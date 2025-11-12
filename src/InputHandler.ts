import { Point } from './types';

export class InputHandler {
  private canvas: HTMLCanvasElement;
  private mouseDownHandler: ((point: Point) => void) | null = null;
  private mouseMoveHandler: ((point: Point) => void) | null = null;
  private mouseUpHandler: (() => void) | null = null;
  private keyDownHandler: ((key: string) => void) | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    this.canvas.addEventListener('mousedown', this.handleMouseDown.bind(this));
    this.canvas.addEventListener('mousemove', this.handleMouseMove.bind(this));
    this.canvas.addEventListener('mouseup', this.handleMouseUp.bind(this));
    document.addEventListener('keydown', this.handleKeyDown.bind(this));
  }

  private handleMouseDown(event: MouseEvent): void {
    if (this.mouseDownHandler) {
      const point = this.getCanvasPoint(event);
      this.mouseDownHandler(point);
    }
  }

  private handleMouseMove(event: MouseEvent): void {
    if (this.mouseMoveHandler) {
      const point = this.getCanvasPoint(event);
      this.mouseMoveHandler(point);
    }
  }

  private handleMouseUp(event: MouseEvent): void {
    if (this.mouseUpHandler) {
      this.mouseUpHandler();
    }
  }

  private handleKeyDown(event: KeyboardEvent): void {
    if (this.keyDownHandler) {
      this.keyDownHandler(event.key);
    }
  }

  private getCanvasPoint(event: MouseEvent): Point {
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }

  setMouseDownHandler(handler: (point: Point) => void): void {
    this.mouseDownHandler = handler;
  }

  setMouseMoveHandler(handler: (point: Point) => void): void {
    this.mouseMoveHandler = handler;
  }

  setMouseUpHandler(handler: () => void): void {
    this.mouseUpHandler = handler;
  }

  setKeyDownHandler(handler: (key: string) => void): void {
    this.keyDownHandler = handler;
  }

  destroy(): void {
    this.canvas.removeEventListener('mousedown', this.handleMouseDown.bind(this));
    this.canvas.removeEventListener('mousemove', this.handleMouseMove.bind(this));
    this.canvas.removeEventListener('mouseup', this.handleMouseUp.bind(this));
    document.removeEventListener('keydown', this.handleKeyDown.bind(this));
  }
}
