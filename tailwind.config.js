import forms from '@tailwindcss/forms'
import containerQueries from '@tailwindcss/container-queries'

// Same theme the old pages loaded from the Tailwind CDN
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        surface: '#fdfae9',
        primary: '#366a19',
        secondary: '#365e9f',
        background: '#fdfae9',
        'on-surface': '#1c1c13',
        'inverse-surface': '#313126',
        'inverse-on-surface': '#f4f1e1',
      },
      fontFamily: {
        'headline-md': ['Harmond', 'serif'],
        'body-md': ['Harmond', 'serif'],
        pixel: ['Harmond', 'serif'],
      },
    },
  },
  plugins: [forms, containerQueries],
}
