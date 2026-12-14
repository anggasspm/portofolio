/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        stone: {
          canvas: '#ECEBE7',
          soft: '#E3E1DB',
          frame: '#DDDAD2',
        },
        ink: {
          DEFAULT: '#141413',
          muted: '#666560',
          faint: '#9A9892',
        },
        cobalt: {
          DEFAULT: '#2A48FF',
          hover: '#1F3BE0',
        },
      },
      fontFamily: {
        sans: ['"Instrument Sans Variable"', 'Helvetica Neue', 'Arial', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
