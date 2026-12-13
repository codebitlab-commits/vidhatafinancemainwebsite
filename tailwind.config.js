/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EEF2F8',
          100: '#DCE4F0',
          200: '#B8C8E0',
          300: '#8CA5C9',
          400: '#5C7AA8',
          500: '#3A5685',
          600: '#27406C',
          700: '#1B3260',
          800: '#142D59',
          900: '#101F3C',
          950: '#0A1428',
        },
        gold: {
          50: '#FDF8EA',
          100: '#FAEFCB',
          200: '#F5E095',
          300: '#EFCE5E',
          400: '#E9BC33',
          500: '#E5AD19',
          600: '#C48D10',
          700: '#9C6C0E',
          800: '#7A5411',
          900: '#644412',
        },
        cloud: '#F3F5F9',
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(20, 45, 89, 0.08)',
        card: '0 4px 20px rgba(20, 45, 89, 0.07)',
        gold: '0 8px 24px rgba(229, 173, 25, 0.35)',
      },
    },
  },
  plugins: [],
};
