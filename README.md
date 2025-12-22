# 🧠 Memory Grid - Brain Training Game

A modern, responsive memory game built with Next.js 16 to train your visual memory and concentration skills. Challenge yourself to remember and find highlighted blocks across increasingly difficult grid patterns.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?logo=next.js)
![React](https://img.shields.io/badge/React-19.2-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.0-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- **Three Difficulty Levels**: Easy, Medium, and Hard modes with progressively challenging grids
- **Visual Memory Training**: Remember highlighted blocks and find them within a time limit
- **Combo System**: Build combos for bonus points with consecutive correct answers
- **Lives System**: Strategic gameplay with limited lives
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile devices
- **Beautiful Animations**: Smooth CSS animations for visual feedback
- **Dark Theme**: Eye-friendly dark color scheme by default

## 🎮 How to Play

1. **Select Difficulty**: Choose between Easy, Medium, or Hard mode
2. **Memorize**: Watch as certain blocks are highlighted on the grid
3. **Find**: After the memorization phase, click on the blocks you remember
4. **Score**: Earn points for correct selections, build combos for bonus points
5. **Survive**: Don't run out of lives by clicking wrong blocks!

## 📊 Difficulty Settings

| Difficulty | Grid Size | Blocks to Remember | Memorize Time | Find Time     | Points |
|------------|-----------|-------------------|---------------|---------------|--------|
| Easy       | 4×4       | 5-7 blocks        | 3 seconds     | 10-15 seconds | 10     |
| Medium     | 6×6       | 10-12 blocks      | 2 seconds     | 8-10 seconds  | 15     |
| Hard       | 8×8       | 18-22 blocks      | 1.5 seconds   | 5-7 seconds   | 25     |

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) (New York style)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with CSS variables
- **Icons**: [Lucide React](https://lucide.dev/)
- **Analytics**: [Vercel Analytics](https://vercel.com/analytics)
- **Fonts**: Geist Sans & Geist Mono

## 📦 Project Structure

```
memory-game/
├── app/
│   ├── globals.css      # Global styles and CSS variables
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main game component
├── components/
│   ├── ui/              # shadcn/ui components
│   └── theme-provider.tsx
├── hooks/               # Custom React hooks
├── lib/
│   └── utils.ts         # Utility functions
├── styles/
│   └── globals.css      # Additional styles
├── components.json      # shadcn/ui configuration
├── next.config.mjs      # Next.js configuration
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later
- pnpm (recommended) or npm/yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/nurmhm/memory-game.git
   cd memory-game
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

| Command        | Description                              |
|----------------|------------------------------------------|
| `pnpm dev`     | Start development server                 |
| `pnpm build`   | Build for production                     |
| `pnpm start`   | Start production server                  |
| `pnpm lint`    | Run ESLint                               |

## 🎨 Customization

### Modify Game Settings

Edit the `CONFIG` object in `app/page.tsx` to adjust:

- Grid sizes
- Number of highlighted blocks
- Memorization time
- Find time limits
- Lives count
- Scoring values

```typescript
const CONFIG: Record<Difficulty, GameConfig> = {
  easy: {
    gridSize: 4,
    highlightCount: { min: 5, max: 7 },
    memorizeTime: 3000,
    findTime: { min: 10000, max: 15000 },
    lives: 3,
    correctScore: 10,
    wrongLivesPenalty: 1,
  },
  // ... other difficulties
}
```

### Theme Colors

Customize colors in `app/globals.css` using CSS custom properties:

```css
:root {
  --primary: oklch(0.65 0.2 260);
  --accent: oklch(0.6 0.18 280);
  --background: oklch(0.35 0.015 240);
  /* ... more variables */
}
```

## 📱 Responsive Design

The game is fully responsive and optimized for:

- **Desktop**: Full-size grid with hover effects
- **Tablet**: Adapted layout with touch-friendly blocks
- **Mobile**: Compact design with scaled grid sizes

## 🔧 Configuration Files

- **`components.json`**: shadcn/ui configuration (New York style, Lucide icons)
- **`next.config.mjs`**: Next.js settings with image optimization disabled for static exports
- **`tsconfig.json`**: TypeScript configuration with path aliases

## 📈 Analytics

The project includes Vercel Analytics for tracking usage. Analytics are automatically enabled when deployed to Vercel.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

Developed by [Akash](https://github.com/nurmhm)

---

⭐ If you find this project helpful, please give it a star on GitHub!
