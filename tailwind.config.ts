import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './content/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#FAF8F5',
        'bg-alt': '#F2EEE8',
        ink: '#1C1A17',
        'ink-soft': '#5A544C',
        line: '#DFD8CE',
        accent: '#8A7A63',
        'accent-deep': '#4A4137',
      },
      fontFamily: {
        sans: [
          'var(--font-body)',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        display: ['var(--font-display)', 'Georgia', 'Times New Roman', 'serif'],
      },
      letterSpacing: {
        wide2: '0.08em',
        wide3: '0.16em',
        wide4: '0.24em',
      },
      maxWidth: {
        prose2: '68ch',
        shell: '1280px',
      },
      transitionTimingFunction: {
        out2: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
