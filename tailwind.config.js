/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        terracota: {
          50: '#fdf3f1',
          100: '#fbe5e0',
          200: '#f6cfc6',
          300: '#efb0a2',
          400: '#e48570',
          500: '#C8553D',
          600: '#b54430',
          700: '#973827',
          800: '#7d3123',
          900: '#682d22',
        },
        crema: {
          50: '#fdfcf5',
          100: '#F4E8C1',
          200: '#ecd99b',
          300: '#e0c56e',
          400: '#d4ae47',
          500: '#c4982f',
        },
        verde: {
          50: '#f0f5f5',
          100: '#d9eae9',
          200: '#b3d5d4',
          300: '#82b9b7',
          400: '#5C8D89',
          500: '#4a7470',
          600: '#3d5f5c',
          700: '#334e4c',
          800: '#2b4140',
          900: '#263736',
        },
        carbon: '#2C3E50',
      },
      fontFamily: {
        sans: ['Nunito', 'Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.85)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-down': {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'float-y': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':       { transform: 'translateY(-18px) rotate(8deg)' },
        },
        'float-y-rev': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':       { transform: 'translateY(18px) rotate(-8deg)' },
        },
        'drift': {
          '0%, 100%': { transform: 'translate(0px, 0px) rotate(0deg)' },
          '33%':       { transform: 'translate(10px, -16px) rotate(14deg)' },
          '66%':       { transform: 'translate(-8px, -26px) rotate(-8deg)' },
        },
        'wiggle': {
          '0%, 100%': { transform: 'rotate(-12deg) scale(1)' },
          '50%':       { transform: 'rotate(12deg) scale(1.12)' },
        },
      },
      animation: {
        'fade-in-up':  'fade-in-up 0.45s ease-out both',
        'fade-in':     'fade-in 0.35s ease-out both',
        'scale-in':    'scale-in 0.4s cubic-bezier(0.34,1.56,0.64,1) both',
        'slide-down':  'slide-down 0.3s ease-out both',
        'bounce-soft': 'bounce-soft 2s ease-in-out infinite',
        'float-y':     'float-y 4s ease-in-out infinite',
        'float-y-rev': 'float-y-rev 5s ease-in-out infinite',
        'drift':       'drift 6s ease-in-out infinite',
        'wiggle':      'wiggle 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
