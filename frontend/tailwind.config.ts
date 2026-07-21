import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4f46e5',
          foreground: '#ffffff',
        },
        accent: {
          DEFAULT: '#fb923c',
          foreground: '#431407',
        },
        muted: {
          DEFAULT: '#f1f5f9',
          foreground: '#64748b',
        },
      },
      backgroundImage: {
        'hero-glow':
          'radial-gradient(circle at 15% 20%, rgba(79,70,229,0.35), transparent 45%), radial-gradient(circle at 85% 0%, rgba(251,146,60,0.3), transparent 40%)',
      },
      borderRadius: {
        lg: '0.75rem',
        md: '0.5rem',
        sm: '0.25rem',
      },
    },
  },
  plugins: [],
} satisfies Config;
