import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        /* ── Design tokens ── */
        page:    'var(--bg-page)',
        subtle:  'var(--bg-subtle)',
        muted:   'var(--bg-muted)',
        brand: {
          DEFAULT: '#f97316',
          dark:    '#ea580c',
          light:   '#fff7ed',
        },
        hi:      'var(--text-hi)',
        base:    'var(--text-base)',
        dim:     'var(--text-muted)',
        /* ── Nav ── */
        nav: {
          bg:     'var(--nav-bg)',
          border: 'var(--nav-border)',
          text:   'var(--nav-text)',
          hi:     'var(--nav-text-hi)',
        },
        /* ── Legacy ── */
        background: 'var(--bg-page)',
        foreground: 'var(--text-hi)',
        primary: {
          DEFAULT: '#f97316',
          hover:   '#ea580c',
          muted:   'rgba(249,115,22,.1)',
        },
        border: {
          DEFAULT: 'var(--border-base)',
          light:   'var(--border-light)',
          strong:  'var(--border-strong)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        card:       '0 1px 3px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04)',
        'card-md':  '0 4px 16px rgba(0,0,0,.08)',
        'card-lg':  '0 8px 30px rgba(0,0,0,.1)',
        brand:      '0 4px 14px rgba(249,115,22,.25)',
      },
      animation: {
        'fade-in-up':   'fade-in-up .45s ease-out forwards',
        'cursor-blink': 'cursor-blink 1s ease-in-out infinite',
      },
      keyframes: {
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'cursor-blink': {
          '0%,100%': { opacity: '1' },
          '50%':     { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}

export default config
