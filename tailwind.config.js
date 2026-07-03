/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        discord: '#5865F2',
        dark: {
          900: '#0F172A',
          800: '#111827',
          700: '#1F2937',
        }
      }
    },
  },
  plugins: [],
}

