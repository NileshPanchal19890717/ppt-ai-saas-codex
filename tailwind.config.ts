import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B6B',
        secondary: '#4ECDC4',
        accent: '#FFE66D',
        dark: '#1A1A2E',
        light: '#F7F7F9',
        gray: '#95A5A6',
      },
      backgroundImage: {
        'gradient-creator': 'linear-gradient(135deg, #FF6B6B 0%, #4ECDC4 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1A1A2E 0%, #16213E 100%)',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}
export default config
