/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        native: {
          // FONDO: Un azul noche profundo, no negro.
          midnight: '#020617', 
          // DEGRADADO: Un azul real sutil para dar luz.
          cobalt: '#1e3a8a',   
          // DETALLE: Plata metalizada.
          silver: '#E2E8F0',   
          // DETALLE SUAVE: Gris azulado para textos secundarios.
          steel: '#94A3B8',    
          // TEXTO PRINCIPAL: Blanco puro.
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        display: ['"Syncopate"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      boxShadow: {
        'silver-glow': '0 0 20px -5px rgba(226, 232, 240, 0.3)', // Brillo plateado
      }
    },
  },
  plugins: [],
}