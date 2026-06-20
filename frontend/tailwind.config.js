/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        tg: {
          bg: 'var(--tg-theme-bg-color, #ffffff)',
          text: 'var(--tg-theme-text-color, #000000)',
          hint: 'var(--tg-theme-hint-color, #999999)',
          button: 'var(--tg-theme-button-color, #2481cc)',
          button_text: 'var(--tg-theme-button-text-color, #ffffff)',
          secondary_bg: 'var(--tg-theme-secondary-bg-color, #efeff4)',
        }
      }
    },
  },
  plugins: [],
}