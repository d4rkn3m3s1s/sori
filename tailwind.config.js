const { nextui } = require("@nextui-org/react");

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'qratex': {
          'cyan': '#1FB7FF',
          'purple': '#7A3BFF',
          'magenta': '#C840FF',
          'dark': '#0A0A0F',
          'surface': '#1A1A24',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'qratex-gradient': 'linear-gradient(135deg, #1FB7FF 0%, #7A3BFF 50%, #C840FF 100%)',
        'qratex-gradient-2': 'linear-gradient(135deg, #C840FF 0%, #7A3BFF 50%, #1FB7FF 100%)',
        'qratex-gradient-3': 'linear-gradient(to right, #1FB7FF 0%, #7A3BFF 50%, #C840FF 100%)',
        'qratex-radial': 'radial-gradient(circle, #1FB7FF 0%, #7A3BFF 50%, #C840FF 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  darkMode: "class",
  plugins: [nextui()],
}
