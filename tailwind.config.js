/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#040508',
        surface: 'rgba(11, 13, 18, 0.72)',
        panel: 'rgba(15, 17, 23, 0.64)',
        line: 'rgba(255, 244, 224, 0.09)',
        'line-strong': 'rgba(255, 244, 224, 0.2)',
        ink: '#F5F2EB',
        muted: '#989BA6',
        gold: '#E8A855',
        'gold-soft': '#F7D18A',
        amber: '#C76926',
      },
      fontFamily: {
        mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        body: ['"Instrument Sans Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
