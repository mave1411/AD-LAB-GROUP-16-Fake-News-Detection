/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        neon: {
          blue: '#00d4ff',
          purple: '#a855f7',
          cyan: '#06ffd4',
          red: '#ff3c6e',
          green: '#39ff9a',
        },
        void: '#020408',
        deep: '#050c18',
      },
      animation: {
        'float-a': 'floatA 7s ease-in-out infinite',
        'float-b': 'floatB 9s ease-in-out infinite',
        'float-c': 'floatC 8s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 6s ease-in-out infinite',
        'rotate-slow': 'rotateSlow 8s linear infinite',
        'orbit-pulse': 'orbitPulse 2s ease-in-out infinite',
        'border-rotate': 'borderRotate 4s linear infinite',
        'blink': 'blink 1s step-end infinite',
        'scan-line': 'scanLine 3s linear infinite',
        'slide-up': 'slideUp 0.8s ease forwards',
        'fade-in': 'fadeIn 0.6s ease forwards',
        'result-pop': 'resultPop 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards',
        'spinner': 'spinnerRotate 0.7s linear infinite',
        'gradient-x': 'gradientX 3s ease infinite',
      },
      keyframes: {
        floatA: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)' },
        },
        floatB: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(15px) rotate(-3deg)' },
        },
        floatC: {
          '0%, 100%': { transform: 'translateY(0)' },
          '33%': { transform: 'translateY(-12px)' },
          '66%': { transform: 'translateY(8px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.05)' },
        },
        rotateSlow: {
          to: { transform: 'rotate(360deg)' },
        },
        orbitPulse: {
          '0%, 100%': { boxShadow: '0 0 15px #00d4ff' },
          '50%': { boxShadow: '0 0 30px #00d4ff, 0 0 60px rgba(0,212,255,0.3)' },
        },
        borderRotate: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        scanLine: {
          '0%': { top: '-10%' },
          '100%': { top: '110%' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        resultPop: {
          '0%': { opacity: '0', transform: 'scale(0.9) translateY(20px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        spinnerRotate: {
          to: { transform: 'rotate(360deg)' },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      backgroundSize: {
        '300': '300% 300%',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'neon-blue': '0 0 20px rgba(0,212,255,0.4)',
        'neon-purple': '0 0 20px rgba(168,85,247,0.4)',
        'neon-green': '0 0 20px rgba(57,255,154,0.4)',
        'neon-red': '0 0 20px rgba(255,60,110,0.4)',
        'glass': '0 8px 32px rgba(0,0,0,0.4), inset 0 0 0 1px rgba(255,255,255,0.05)',
      },
    },
  },
  plugins: [],
}
