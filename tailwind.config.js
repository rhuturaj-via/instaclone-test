/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff1f7',
          100: '#ffe4f0',
          500: '#ff2d7a',
          600: '#e61f68',
          700: '#b91551',
        },
        accent: {
          100: '#efe9ff',
          500: '#7c4dff',
          600: '#6938ef',
        },
        ink: {
          50: '#f7f7fb',
          100: '#efeff6',
          500: '#6b6f80',
          700: '#2a2d3a',
          900: '#171923',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 20px 60px rgba(255, 45, 122, 0.18)',
      },
    },
  },
  plugins: [],
};
