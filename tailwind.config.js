/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#040711',
          900: '#080D1E',
          850: '#0D1429',
          800: '#121B36',
        },
        electric: {
          400: '#38BDF8',
          500: '#2563EB',
          600: '#1D4ED8',
        },
        nova: {
          400: '#A78BFA',
          500: '#7C3AED',
          600: '#6D28D9',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(56, 189, 248, 0.22), rgba(124, 58, 237, 0.14), transparent)',
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(56, 189, 248, 0.35)',
        'purple-glow': '0 0 45px -10px rgba(124, 58, 237, 0.45)',
      },
      animation: {
        'float-slow': 'float 7s ease-in-out infinite',
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
