/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef9f0',
          100: '#fef3e1',
          200: '#fde7c3',
          300: '#fcd6a5',
          400: '#faa76f',
          500: '#f89a40',
          600: '#e67d1f',
          700: '#bf611c',
          800: '#99501a',
          900: '#7d4217',
        },
        secondary: {
          50: '#fffbf0',
          100: '#fff7e1',
          200: '#ffefc3',
          300: '#ffe5a5',
          400: '#ffd16f',
          500: '#ffbe40',
          600: '#ff9800',
          700: '#f57c00',
          800: '#dd6b1a',
          900: '#b85a17',
        },
        accent: {
          50: '#f5f3f0',
          100: '#e8e5e0',
          200: '#d1ccc4',
          300: '#bab2a8',
          400: '#a39a90',
          500: '#8b8178',
          600: '#6b5f55',
          700: '#4d423a',
          800: '#2f2622',
          900: '#1a1510',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Poppins', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.5s ease-out',
        'gradient': 'gradient 8s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        gradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
    },
  },
  plugins: [],
}
