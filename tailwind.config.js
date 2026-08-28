/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#f5ca49',
          light: '#fce09a',
          bg: '#fffaeb',
          dark: '#d4a82e',
        },
        ink: {
          DEFAULT: '#1a1a1a',
          soft: '#2d2d2d',
          medium: '#666666',
          light: '#999999',
        },
        surface: {
          DEFAULT: '#ffffff',
          soft: '#f7f7f7',
          border: '#eeeeee',
        },
        state: {
          success: '#27ae60',
          error: '#eb5757',
          warning: '#f2994a',
          info: '#2d9cdb',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ping-slow': 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
      }
    },
  },
  plugins: [],
}
