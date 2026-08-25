import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // User Palette
        obsidian: {
          950: '#0e0e0e',
          900: '#161616', // Obsidian Black (#161616)
          850: '#1c1c1c',
          800: '#262626',
          700: '#333333',
          600: '#484848',
        },
        crimson: {
          50: '#fdf2f3',
          100: '#fbe4e7',
          200: '#f7cdd3',
          300: '#f0a7b2',
          400: '#e57588',
          500: '#9b0b23',
          600: '#710014', // Crimson Depth (#710014)
          700: '#5c0010',
          800: '#4a000d',
          900: '#360009',
        },
        sand: {
          50: '#faf7f3',
          100: '#f4ede4',
          200: '#ebdccb',
          300: '#dec4ab',
          400: '#cda687',
          500: '#b38f6f', // Warm Sand (#B38F6F)
          600: '#9d7655',
          700: '#835f44',
          800: '#6c4e3a',
          900: '#583f31',
        },
        pearl: {
          50: '#ffffff',
          100: '#faf9f8',
          200: '#f2f1ed', // Soft Pearl (#F2F1ED)
          300: '#e6e4dc',
          400: '#d5d2c4',
          500: '#bab5a2',
        },
        // Brand mappings
        brand: {
          50: '#fdf2f3',
          100: '#fbe4e7',
          200: '#f7cdd3',
          300: '#debfa2',
          400: '#b38f6f', // Warm Sand
          500: '#9b0b23',
          600: '#710014', // Crimson Depth
          700: '#5c0010',
          800: '#4a000d',
          900: '#360009',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(60% 60% at 50% 10%, rgba(113, 0, 20, 0.28) 0%, rgba(179, 143, 111, 0.12) 50%, rgba(22, 22, 22, 0) 100%)',
        'crimson-glow': 'radial-gradient(500px circle at 50% 50%, rgba(113, 0, 20, 0.25), transparent 70%)',
        'sand-glow': 'radial-gradient(400px circle at 50% 50%, rgba(179, 143, 111, 0.15), transparent 60%)',
      },
      boxShadow: {
        'crimson': '0 0 35px -5px rgba(113, 0, 20, 0.45)',
        'crimson-lg': '0 0 55px -10px rgba(113, 0, 20, 0.6)',
        'sand': '0 0 30px -5px rgba(179, 143, 111, 0.3)',
        'tahoe': '0 12px 40px -10px rgba(0, 0, 0, 0.6), inset 0 1px 0 0 rgba(242, 241, 237, 0.12)',
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'floatSlow 7s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.02)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
};

export default config;
