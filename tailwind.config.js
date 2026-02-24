/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        phantom: {
          bg: '#0d0d12',
          card: '#16161a',
          tertiary: '#1e1e24',
          purple: '#ab47bc',
          'purple-light': '#d4d7f7',
          green: '#22c55e',
          'green-bg': 'rgba(34, 197, 94, 0.15)',
          red: '#ef4444',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
