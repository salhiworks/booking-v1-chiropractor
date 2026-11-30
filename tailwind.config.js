/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Art direction (Prompt 1): warm stone page, sage mist bands, deep blue for action, clay for small highlights only.
        page: '#F6F4F0',
        band: '#E8ECE6',
        ink: { DEFAULT: '#1F2A2E', muted: '#4F5B5F', soft: '#5A6669' },
        primary: { DEFAULT: '#1F3F8F', dark: '#193373', deep: '#152B5E', tint: '#E4E9F4' },
        accent: { DEFAULT: '#C98B5E', soft: '#F4E7DB', ink: '#8A4F27' },
        sage: { DEFAULT: '#8FA394', line: '#CDD5CB' },
        line: '#DDD8CF',
        danger: { DEFAULT: '#A32727', soft: '#FBECEC' },
        warn: { DEFAULT: '#8A5300', soft: '#FFF4E0' },
      },
      fontFamily: {
        display: ['Figtree', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(31,42,46,0.04), 0 8px 24px -12px rgba(31,42,46,0.12)',
        lift: '0 2px 4px rgba(31,42,46,0.06), 0 24px 48px -24px rgba(31,42,46,0.26)',
      },
      maxWidth: { site: '76rem' },
      keyframes: {
        fade: { from: { opacity: '0' }, to: { opacity: '1' } },
        slidein: { from: { transform: 'translateX(100%)' }, to: { transform: 'translateX(0)' } },
      },
      animation: {
        fade: 'fade 180ms ease-out',
        slidein: 'slidein 200ms ease-out',
      },
    },
  },
  plugins: [],
}
