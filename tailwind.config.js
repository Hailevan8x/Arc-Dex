/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        arc: {
          bg: '#0A0B0F',
          surface: '#111318',
          card: '#16181F',
          border: '#1E2028',
          hover: '#1A1C24',
          accent: '#5B6CF9',
          'accent-light': '#7B8CFF',
          'accent-glow': 'rgba(91,108,249,0.15)',
          green: '#22D87A',
          'green-dim': 'rgba(34,216,122,0.12)',
          red: '#FF5B5B',
          yellow: '#FFB800',
          text: '#E8EAF2',
          muted: '#6B7090',
          subtle: '#3A3E52',
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'shimmer': 'shimmer 2s infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(12px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(91,108,249,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(91,108,249,0.6)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-arc': 'linear-gradient(135deg, #5B6CF9 0%, #8B5CF6 100%)',
      },
    },
  },
  plugins: [],
};
