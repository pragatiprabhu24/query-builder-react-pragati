/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
       keyframes: {
        blink: {
          '0%, 100%': { backgroundColor: '#16a34a' }, 
          '50%': { backgroundColor: '#3F7D58' }       
        },
      },
      animation: {
        'blink-fast': 'blink 0.5s infinite',
      },
    },
  },
  plugins: [],
}