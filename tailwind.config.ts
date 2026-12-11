import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'vibe-void': '#030111',
        'vibe-night': '#111433',
        'vibe-cobalt': '#3e63ff',
        'vibe-coral': '#ff6b8a',
        'vibe-lilac': '#b7a8ff',
        'vibe-ice': '#f3f5ff',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 28px 120px -45px rgba(62, 99, 255, 0.55)',
      },
    },
  },
  plugins: [],
}

export default config
