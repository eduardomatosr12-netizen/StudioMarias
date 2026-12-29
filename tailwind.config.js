/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-page': '#FFFFFF',
        'bg-subtle': '#FFFBFD',
        'bg-surface': '#FFFFFF',
        'bg-muted': '#FAFAFA',
        'text-primary': '#111111',
        'text-secondary': '#52525B',
        'text-muted': '#A1A1AA',
        'text-inverse': '#FFFFFF',
        'pink-50': '#FDF2F8',
        'pink-100': '#FCE7F3',
        'pink-200': '#FBCFE8',
        'pink-300': '#F9A8D4',
        'pink-400': '#F472B6',
        'pink-500': '#E91E63',
        'border-default': '#F4F4F5',
        'border-pink': '#FBCFE8',
        'shadow-card': '0 4px 20px -2px rgba(17, 17, 17, 0.04)',
        'shadow-pink': '0 8px 24px -4px rgba(249, 168, 212, 0.25)',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        serif: ['Cormorant Garamond', 'serif'],
      },
      borderRadius: {
        lg: '1.5rem',
        md: '1rem',
        sm: '0.5rem',
      },
      shadows: {
        card: '0 4px 20px -2px rgba(17, 17, 17, 0.04)',
        pink: '0 8px 24px -4px rgba(249, 168, 212, 0.25)',
      },
    },
  },
  plugins: [],
}