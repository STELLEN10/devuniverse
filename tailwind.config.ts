import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Bebas Neue', 'sans-serif'],
        body:    ['Cabinet Grotesk', 'sans-serif'],
        mono:    ['DM Mono', 'monospace'],
      },
      colors: {
        bg:      '#030305',
        surface: '#0a0a0f',
        cyan:    '#00f5ff',
        violet:  '#9b5de5',
        pink:    '#f72585',
        gold:    '#ffd60a',
        rust:    '#ce422b',
        teal:    '#4ecdc4',
      },
      animation: {
        'fade-up':    'fadeUp 0.8s ease both',
        'shimmer':    'shimmer 4s linear infinite',
        'float':      'floatY 3s ease-in-out infinite',
        'scan':       'scanLine 6s linear infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
