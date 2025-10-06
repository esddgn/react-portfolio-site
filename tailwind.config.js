/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['Inter','ui-sans-serif','system-ui','-apple-system'],
      },
      colors: {
        ink: "#0b0b12",
        purpleGlow: "#8A5CF6"
      },
      boxShadow: {
        soft: '0 10px 40px rgba(0,0,0,.35)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        blob: "blob 12s ease-in-out infinite",
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        blob: {
          '0%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(20px,-30px) scale(1.05)' },
          '66%': { transform: 'translate(-15px,20px) scale(.97)' },
          '100%': { transform: 'translate(0,0) scale(1)' }
        }
      }
    },
  },
  plugins: [require("@tailwindcss/typography")],

}
