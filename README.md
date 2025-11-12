# JezzBall Game

A TypeScript implementation of the classic JezzBall arcade game using HTML5 Canvas.

## About

JezzBall is a classic puzzle arcade game where you must trap bouncing balls by building walls. The goal is to fill at least 75% of the play area while avoiding collisions with the balls during wall construction.

This project recreates the nostalgic gameplay with modern web technologies, featuring:
- Progressive difficulty across 8 levels
- Classic retro-inspired visual design
- Smooth ball physics and collision detection
- Responsive keyboard and mouse controls

## Technologies Used

- **TypeScript** - Type-safe game logic and architecture
- **HTML5 Canvas** - High-performance 2D rendering
- **Vite** - Fast development server and build tool
- **CSS3** - Retro-styled UI with gradient backgrounds

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Jdrew001/jezzball-game.git
cd jezzball-game
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

## How to Play

### Objective
Fill 75% or more of the play area by building walls to trap the bouncing balls. Complete all 8 levels!

### Controls
- **SPACE** - Start game / Resume from pause / Advance to next level / Restart after game over
- **ESC** - Pause/Unpause the game
- **MOUSE** - Click anywhere in the play area to build a wall
  - Walls grow from the nearest edge (top, bottom, left, or right)
  - Walls turn yellow while building
  - Walls turn blue when complete

### Rules
- You start with 5 lives
- If a ball hits a wall while it's being built (yellow), you lose a life and the wall is destroyed
- Successfully completed walls (blue) are permanent and balls bounce off them
- Each completed wall adds 10 points to your score
- Reach 75% filled to advance to the next level
- Each level adds more balls and increases their speed

## Project Structure

```
jezzball-game/
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite bundler configuration
├── .gitignore           # Git ignore rules
├── index.html           # Main HTML file with canvas
├── README.md            # This file
├── src/
│   ├── types.ts         # TypeScript type definitions
│   ├── constants.ts     # Game constants and configurations
│   ├── Ball.ts          # Ball entity with physics
│   ├── Wall.ts          # Wall entity with build mechanics
│   ├── Physics.ts       # Collision detection utilities
│   ├── Renderer.ts      # Canvas rendering system
│   ├── InputHandler.ts  # Mouse and keyboard input
│   ├── Game.ts          # Main game logic and state machine
│   ├── main.ts          # Game loop and initialization
│   └── styles.css       # Game styling
└── assets/
    └── sounds/          # Sound effects (future feature)
```

## Game Architecture

The game follows object-oriented principles with clear separation of concerns:

- **Game.ts** - Core game state machine managing menu, playing, paused, level complete, and game over states
- **Ball.ts** - Ball entities with velocity-based physics and boundary collision
- **Wall.ts** - Wall entities that grow from edges and detect completion
- **Physics.ts** - Static collision detection methods (AABB, circle-rectangle)
- **Renderer.ts** - All canvas drawing operations and screen rendering
- **InputHandler.ts** - Event handling for mouse and keyboard input
- **main.ts** - Game loop using requestAnimationFrame for smooth updates

## Development Roadmap

### Version 1.0 (Current) ✅
- [x] Core gameplay mechanics
- [x] Ball physics with boundary collision
- [x] Wall building system
- [x] 8 progressive levels
- [x] Lives and scoring system
- [x] Game state management
- [x] Retro visual design

### Version 2.0 (Planned)
- [ ] Sound effects and background music
- [ ] Particle effects for wall completion
- [ ] Power-ups (slow-mo, extra lives)
- [ ] High score persistence (localStorage)
- [ ] Mobile touch controls
- [ ] Difficulty settings

### Version 3.0 (Future)
- [ ] Multiplayer mode
- [ ] Level editor
- [ ] Custom themes
- [ ] Achievements system
- [ ] Online leaderboards

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Inspired by the original JezzBall game developed by Dima Pavlovsky
- Built as a learning project to explore TypeScript and HTML5 Canvas
- Thanks to the classic arcade games that inspired a generation of developers

---

**Enjoy the game!** 🎮
