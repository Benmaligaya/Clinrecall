/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: '#F8FAFC',
          card: '#FFFFFF',
          border: '#E2E8F0',
          ink: '#0F172A',
          muted: '#475569',
          darkBg: '#0F172A',
          darkCard: '#1E293B',
          darkBorder: '#334155',
          darkInk: '#F8FAFC',
          darkMuted: '#94A3B8',
          teal: '#0F766E',
          tealLight: '#0D9488',
          alert: '#DC2626',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'Plus Jakarta Sans',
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
