/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        chart: {
          deep: '#0B1E2D',    // deep chart-blue background, not pure black
          ink: '#13293D',     // panel surfaces
          line: '#2C4A5E',    // hairline rules / grid
        },
        brass: {
          DEFAULT: '#C98A3E',
          bright: '#E0A85C',
          dim: '#8A6332',
        },
        parchment: {
          DEFAULT: '#E8DCC4',
          dim: '#D8CBAE',
        },
        signal: {
          red: '#C44536',
          green: '#5E8C61',
        },
        fog: {
          DEFAULT: '#F2EFE6',
          dim: '#7A93A3',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'chart-grid':
          'linear-gradient(rgba(44,74,94,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(44,74,94,0.35) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '40px 40px',
      },
    },
  },
  plugins: [],
};
