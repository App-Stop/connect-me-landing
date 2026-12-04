/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#f03d3d',
        ink: '#0a0505',
        maroon: '#3c0c0c',
        card: '#1c1a1a',
        pass: '#1a0c0c',
        snow: '#f9f4f4',
        mist: '#e0dada',
        muted: '#c4bdbd',
      },
      fontFamily: {
        sans: ['"SF Pro Display"', '"SF Pro"', '-apple-system', 'BlinkMacSystemFont', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'brand-b': 'linear-gradient(180deg, #fa4747 0%, #b3282a 100%)',
        'brand-b2': 'linear-gradient(180deg, #fa4747 0%, #c8282c 100%)',
        'brand-diag': 'linear-gradient(135deg, #fa4747 0%, #b3282a 100%)',
        'brand-l': 'linear-gradient(270deg, #fa4747 0%, #b3282a 100%)',
        'casual-b': 'linear-gradient(180deg, #e7a200 0%, #b66100 100%)',
        'hookup-b': 'linear-gradient(180deg, #c800ff 0%, #2200a8 100%)',
      },
      fontWeight: {
        heavy: '860',
      },
    },
  },
  plugins: [],
}
