/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
    '../packages/theme/src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--pp-bg)',
        'background-subtle': 'var(--pp-bg-subtle)',
        surface: 'var(--pp-surface)',
        'surface-elevated': 'var(--pp-surface-elevated)',
        sidebar: 'var(--pp-sidebar)',
        'on-surface': 'var(--pp-text)',
        'on-surface-secondary': 'var(--pp-text-secondary)',
        muted: 'var(--pp-text-muted)',
        primary: 'var(--pp-primary)',
        'primary-hover': 'var(--pp-primary-hover)',
        'on-primary': 'var(--pp-primary-contrast)',
        'soft-accent': 'var(--pp-soft-accent)',
        outline: 'var(--pp-border)',
        success: 'var(--pp-success)',
        warning: 'var(--pp-warning)',
        error: 'var(--pp-error)',
        info: 'var(--pp-info)',
      },
      fontFamily: {
        display: ['"Manrope"', '"Inter"', 'sans-serif'],
        grotesk: ['"Manrope"', '"Inter"', 'sans-serif'],
        headline: ['"Manrope"', '"Inter"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        inter: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
