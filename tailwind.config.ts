import type { Config } from 'tailwindcss';

export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx,js,jsx}'
  ],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        admin: {
          primary: 'var(--admin-primary)',
          success: 'var(--admin-success)',
          accent: 'var(--admin-accent)',
          tertiary: 'var(--admin-tertiary)'
        }
      },
      borderRadius: {
        '4': '1rem'
      },
      scale: {
        '102': '1.02'
      },
      boxShadow: {
        lift: '0 8px 24px rgba(0,0,0,0.08)'
      }
    }
  },
  plugins: [],
} satisfies Config;