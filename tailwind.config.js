/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        heading: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        bg: {
          DEFAULT: '#0B0F14',
          section: '#10151C',
          card: '#151C25',
          elevated: '#1A232E',
        },
        border: {
          DEFAULT: '#26313D',
          subtle: '#1E2732',
        },
        text: {
          main: '#F1F5F9',
          secondary: '#A1AAB5',
          muted: '#6B7785',
        },
        accent: {
          green: '#39D98A',
          DEFAULT: '#39D98A',
          blue: '#38BDF8',
        },
      },
      maxWidth: {
        'container': '72rem',
      },
    },
  },
  plugins: [],
}
