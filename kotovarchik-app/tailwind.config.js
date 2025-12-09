/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // We will implement manual dark mode toggling
  theme: {
    extend: {
      colors: {
        background: {
          light: '#FFF9F4',
          dark: '#1E1A19',
        },
        surface: {
          light: '#FFFFFF',
          dark: '#2A2423',
        },
        accent: {
          primary: '#FFBC7D', // Warm Peach
          secondary: '#FFDAA6', // Soft Butter Yellow
        },
        text: {
          main: '#3C2F2F',
          muted: '#7A6960',
          darkMain: '#F5EDE5',
          darkMuted: '#BFAFA7',
        },
        status: {
          success: '#65C18C',
          warning: '#FFA07A',
        }
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      fontFamily: {
        sans: ['"Nunito"', 'sans-serif'], // Friendly rounded sans
      }
    },
  },
  plugins: [],
}
