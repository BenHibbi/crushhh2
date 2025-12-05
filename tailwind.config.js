/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        oil: '#080808',
        concrete: '#1f1f1f',
        steel: '#444444',
        bone: '#EAEAEA',
        signal: '#FF3300',
      },
      fontFamily: {
        display: ['Koulen', 'sans-serif'],
        mono: ['Azeret Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
