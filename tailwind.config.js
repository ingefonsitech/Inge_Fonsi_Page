/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './404.html',
    './about/**/*.html',
    './proyectos/**/*.html',
    './privacidad/**/*.html',
    './blog/_templates/**/*.html',
    './blog/posts/**/*.md',
    './_partials/**/*.html',
    './scripts/**/*.mjs',
    './assets/js/**/*.js',
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#0c0d12',
        'bg-panel': '#13151f',
        'border-dim': '#1f2231',
        'accent-cyan': '#00bcd4',
        'accent-orange': '#ff5722',
      },
      fontFamily: {
        oswald: ['Oswald', 'sans-serif'],
        montserrat: ['Montserrat', 'sans-serif'],
        mono: ['Roboto Mono', 'monospace'],
        fira: ['Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
};
