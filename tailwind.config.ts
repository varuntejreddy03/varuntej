// Tailwind config — Gallery Alabaster, Obsidian Ink, Sapphire Cobalt, JetBrains Mono precision.
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './hooks/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './App.tsx',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563EB',
        'primary-hover': '#1D4ED8',
        paper: '#FAFAF8',
        ink: '#111110',
        'ink-soft': '#3F3E3A',
        muted: {
          DEFAULT: '#F2F1EC',
          foreground: '#68655E',
        },
        line: '#E6E4DD',
        night: '#141413',
        surface: '#FFFFFF',
        accent: {
          DEFAULT: '#2563EB',
          soft: '#EFF4FF',
          light: '#93C5FD',
        },
      },
      fontFamily: {
        sans: ['var(--font-body)', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        heading: ['var(--font-display)', 'Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(17, 17, 16, 0.04)',
        'card-hover': '0 16px 40px -12px rgba(17, 17, 16, 0.09)',
        'elevated': '0 24px 60px -15px rgba(17, 17, 16, 0.12)',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      },
      maxWidth: {
        container: '1160px',
      },
    },
  },
  plugins: [],
};

export default config;
