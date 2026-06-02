import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1',
        'primary-dark': '#4f46e5',
        accent: '#f97316',
        sidebar: '#0f172a',
        'sidebar-hover': '#1e293b',
      },
      boxShadow: {
        soft: '0 4px 24px rgba(15, 23, 42, 0.08)',
        card: '0 2px 8px rgba(15, 23, 42, 0.06)',
        glow: '0 0 0 3px rgba(99, 102, 241, 0.15)',
      },
    },
  },
  plugins: [],
} satisfies Config;
