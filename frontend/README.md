# NewsRadar — Fake News Detector

A professional, production-grade AI-powered fake news detection frontend built with React, Vite, Tailwind CSS v3, and Framer Motion.

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 18 | UI framework |
| Vite | 5 | Build tool & dev server |
| Tailwind CSS | 3.4 | Utility-first styling |
| Framer Motion | 11 | Animations |
| Lucide React | 0.383 | Icons |

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Cursor.jsx        # Custom animated cursor
│   ├── Particles.jsx     # Canvas particle network
│   ├── Navbar.jsx        # Fixed navbar with mobile menu
│   ├── Hero.jsx          # Landing hero with typewriter
│   ├── Detector.jsx      # Main analysis tool
│   ├── ResultCard.jsx    # Analysis result display
│   ├── About.jsx         # Technology stack section
│   └── Footer.jsx        # Footer with links
├── hooks/
│   ├── useTypewriter.js  # Typewriter animation hook
│   └── useActiveSection.js # Scroll spy hook
├── constants.js          # All shared data/copy
├── App.jsx               # Root component
├── main.jsx              # Entry point
└── index.css             # Tailwind + global styles
```

## Connecting a Real ML Model

Replace the simulation in `Detector.jsx` with a real API call:

### Option 1: Hugging Face (Free)
```js
const response = await fetch(
  'https://api-inference.huggingface.co/models/mrm8488/bert-tiny-finetuned-fake-news-detection',
  {
    method: 'POST',
    headers: { Authorization: `Bearer ${import.meta.env.VITE_HF_TOKEN}` },
    body: JSON.stringify({ inputs: input }),
  }
)
const data = await response.json()
```

### Option 2: OpenAI GPT-4
```js
const response = await fetch('https://api.openai.com/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${import.meta.env.VITE_OPENAI_KEY}`,
  },
  body: JSON.stringify({
    model: 'gpt-4',
    messages: [
      { role: 'system', content: 'You are a fake news detector. Reply only with JSON: { "result": "FAKE" | "REAL", "confidence": 0-100, "explanation": "..." }' },
      { role: 'user', content: input },
    ],
  }),
})
```

## Environment Variables

Create a `.env` file:
```
VITE_HF_TOKEN=your_huggingface_token
VITE_OPENAI_KEY=your_openai_key
```

## Features

- ✅ Particle network canvas background
- ✅ Custom animated cursor
- ✅ Typewriter hero text cycling through phrases
- ✅ Framer Motion page animations
- ✅ Glassmorphism cards with glow effects
- ✅ Animated SVG confidence ring
- ✅ Multi-step loading progress bar
- ✅ Scroll-spy active nav links
- ✅ Mobile-responsive with animated hamburger menu
- ✅ Tailwind CSS v3 with custom config
- ✅ Fully separated component architecture
