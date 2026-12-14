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
        paper: {
          DEFAULT: '#F4F1EA',
          matte: '#EAE5DA',
          sheet: '#FAF8F3',
        },
        ink: {
          DEFAULT: '#151412',
          muted: '#5D5A53',
          faint: '#8D8980',
        },
        stamp: {
          DEFAULT: '#C23424',
          soft: '#F6E2DF',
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
