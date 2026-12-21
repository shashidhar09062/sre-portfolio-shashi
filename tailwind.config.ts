import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        graphite: '#151719',
        'deep-graphite': '#202428',
        elevated: '#292E32',
        'industrial-steel': '#3D454A',
        'secondary-steel': '#556067',
        silver: '#B5BBC0',
        ivory: '#F2F0E9',
        'warm-ivory': '#F2F0E9',
        'electric-orange': '#E97845',
        copper: '#A56B4D',
        'muted-orange': '#A56B4D',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'JetBrains Mono', 'monospace'],
        display: ['var(--font-instrument-serif)', 'Instrument Serif', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};

export default config;
