/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: { colors: { ink: '#0B0B0D', gold: '#D4AF37', 'gold-light': '#F1D27A' }, fontFamily: { sans: ['Inter', 'sans-serif'], display: ['Space Grotesk', 'sans-serif'], mono: ['DM Mono', 'monospace'] } } },
  plugins: [],
};
