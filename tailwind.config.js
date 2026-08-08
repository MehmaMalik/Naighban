/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          600: '#059669',
          700: '#047857',
          800: '#064E3B',
          900: '#00392B',
          950: '#00261D',
        },
        nigheban: {
          primary: '#004D40',    // Deep Teal from prompt & design
          primaryDark: '#00392B',
          primaryLight: '#00796B',
          accent: '#E53935',     // Warning red accent
          accentHover: '#C62828',
          bg: '#F4F7F6',
          card: '#FFFFFF',
          gold: '#F59E0B',
          sky: '#E0F2FE',
          skyText: '#0369A1'
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 10px 25px -5px rgba(0, 77, 64, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.03)',
        'glow': '0 0 20px rgba(0, 77, 64, 0.2)',
        'hazard': '0 4px 20px rgba(229, 57, 53, 0.25)',
      }
    },
  },
  plugins: [],
}
