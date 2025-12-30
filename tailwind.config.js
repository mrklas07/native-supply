/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        native: {
          black: '#050508',       // Deep Space Black
          charcoal: '#0D0D0D',    // Para fondos secundarios
          chrome: '#E0E5FF',      // Blanco frío / Efecto Cromo base
          silver: '#8C8C9A',      // Metal oscuro para textos secundarios
          accent: '#FFFFFF',      // Brillo puro
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Oswald', 'sans-serif'], 
      },
      backgroundImage: {
        'chrome-gradient': 'linear-gradient(135deg, #E0E5FF 0%, #8C8C9A 50%, #E0E5FF 100%)',
      }
    },
  },
  plugins: [],
}