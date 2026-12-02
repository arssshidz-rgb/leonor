import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        midnight: {
          DEFAULT: '#08090C',
          50: '#161922',
          100: '#11141C',
          200: '#0D1017',
          300: '#08090C',
        },
        royal: {
          navy: '#081426',
          'navy-light': '#0F223F',
          'navy-lighter': '#163056',
          gold: '#C9A45C',
          'gold-light': '#E6C885',
          'gold-dark': '#997736',
          emerald: '#00C878',
          'emerald-dark': '#009E5E',
          burgundy: '#650F24',
          'burgundy-light': '#8A1935',
          ivory: '#F5F1E8',
          muted: '#9AA5B8',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        persian: ['var(--font-vazirmatn)', 'Vazirmatn', 'Tahoma', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 24px rgba(201, 164, 92, 0.22)',
        'gold-lg': '0 0 42px rgba(201, 164, 92, 0.35)',
        emerald: '0 0 20px rgba(0, 200, 120, 0.25)',
        royal: '0 18px 48px rgba(0, 0, 0, 0.55)',
      },
      backgroundImage: {
        'royal-gradient': 'linear-gradient(135deg, #08090C 0%, #081426 55%, #0D1B32 100%)',
        'gold-gradient': 'linear-gradient(135deg, #E8CA82 0%, #C9A45C 50%, #8E6D2F 100%)',
        'burgundy-gradient': 'linear-gradient(135deg, #650F24 0%, #3E0815 100%)',
        'emerald-gradient': 'linear-gradient(135deg, #00E088 0%, #00C878 50%, #009459 100%)',
      },
      animation: {
        'pulse-gold': 'pulseGold 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        shimmer: 'shimmer 2.2s linear infinite',
      },
      keyframes: {
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201, 164, 92, 0.45)' },
          '50%': { boxShadow: '0 0 0 10px rgba(201, 164, 92, 0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
