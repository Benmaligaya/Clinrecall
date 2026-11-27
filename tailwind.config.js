/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: '#F7F6FB',
          card: '#FFFFFF',
          border: '#E5E0F5',
          ink: '#1A152E',
          muted: '#5B5475',
          darkBg: '#110E1B',
          darkCard: '#1B162B',
          darkBorder: '#2E254B',
          darkInk: '#F8FAFC',
          darkMuted: '#A59EC4',
          purple: '#7C3AED',
          purpleLight: '#8B5CF6',
          mint: '#10B981',
          coral: '#F43F5E',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'Segoe UI',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'sans-serif',
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
    },
  },
  plugins: [],
};
