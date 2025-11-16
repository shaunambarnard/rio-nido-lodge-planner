/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Rio Nido Lodge brand colors
        'rio-red': '#7f1d1d',
        'rio-amber': '#fbbf24',
        'rio-stone': '#1c1917',
      },
      fontFamily: {
        cursive: ['Brush Script MT', 'cursive'],
      },
    },
  },
  plugins: [],
}
