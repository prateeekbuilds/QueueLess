import colors from 'tailwindcss/colors';

// Warm "paper + ink + signal orange" palette.
// `blue` is remapped to the brand orange and `gray`/`slate` to warm neutrals so every
// existing page picks up the new look without touching each class name.
const paper = {
  50: '#FAF8F3',
  100: '#F4F0E8',
  200: '#E7E1D5',
  300: '#D3CCBD',
  400: '#A59E8F',
  500: '#7A7466',
  600: '#5B5649',
  700: '#443F35',
  800: '#2A2620',
  900: '#1A1713',
  950: '#0E0C09',
};

const brand = {
  50: '#FFF4EC',
  100: '#FFE5D1',
  200: '#FFC8A3',
  300: '#FFA26B',
  400: '#FF7B38',
  500: '#F25C14',
  600: '#CC420A',
  700: '#A5340A',
  800: '#832B0F',
  900: '#6A2610',
  950: '#3A1006',
};

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        blue: brand,
        primary: brand,
        brand,
        gray: paper,
        slate: paper,
        ink: paper[900],
        paper: paper[50],
        signal: {
          300: '#E3FF7A',
          400: '#D4F94A',
          500: '#C2EA24',
          600: '#9BC10F',
        },
        indigo: colors.violet,
      },
      fontFamily: {
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Bricolage Grotesque"', '"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        xs: '0 1px 1px rgba(26,23,19,0.04)',
        soft: '0 1px 2px rgba(26,23,19,0.04), 0 8px 24px -12px rgba(26,23,19,0.12)',
        lift: '0 2px 4px rgba(26,23,19,0.05), 0 18px 40px -16px rgba(26,23,19,0.22)',
        pop: '5px 5px 0 0 #1A1713',
        'pop-sm': '3px 3px 0 0 #1A1713',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(var(--r, 0deg))' },
          '50%': { transform: 'translateY(-10px) rotate(var(--r, 0deg))' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pop: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '60%': { transform: 'scale(1.04)', opacity: '1' },
          '100%': { transform: 'scale(1)' },
        },
        wiggle: {
          '0%,100%': { transform: 'rotate(-10deg)' },
          '50%': { transform: 'rotate(10deg)' },
        },
        ring: {
          '0%': { transform: 'scale(1)', opacity: '0.55' },
          '100%': { transform: 'scale(2.1)', opacity: '0' },
        },
        tick: {
          '0%': { transform: 'translateY(60%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.2,0.7,0.2,1) both',
        pop: 'pop 0.45s cubic-bezier(0.2,0.9,0.3,1.2) both',
        wiggle: 'wiggle 0.5s ease-in-out infinite',
        ring: 'ring 1.8s ease-out infinite',
        tick: 'tick 0.35s ease-out both',
      },
    },
  },
  plugins: [],
};
