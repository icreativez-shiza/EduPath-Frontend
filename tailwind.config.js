/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { fontFamily: { sans: ['DM Sans', 'sans-serif'], display: ['Manrope', 'sans-serif'] }, colors: { ink: '#18233b', muted: '#74809a', brand: '#5b5ce2', mint: '#dff7ef' }, boxShadow: { soft: '0 12px 40px rgba(31, 45, 85, .07)' } } },
  plugins: [],
}