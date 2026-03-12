/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',  
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'landscape': { 'raw': '(orientation: landscape)' },
        'portrait': { 'raw': '(orientation: portrait)' },
      },
      
      colors: {
        'hex-dark': '#0F1B29',
        'hex-border': '#293543',
      },

      fontFamily: {
        'sans': ['"Plus Jakarta Sans"', 'sans-serif'],
      },

      keyframes: {
        revealBlur: {
          '0%': { opacity: '0', filter: 'blur(15px)', transform: 'scale(0.95) translateY(20px)' },
          '100%': { opacity: '1', filter: 'blur(0)', transform: 'scale(1) translateY(0)' },
        },

        trackingExpand: {
          '0%': { opacity: '0', letterSpacing: '-0.5em', filter: 'blur(5px)' },
          '100%': { opacity: '1', letterSpacing: '0em', filter: 'blur(0)' },
        },

        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'reveal-blur': 'revealBlur 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'tracking-expand': 'trackingExpand 1.5s cubic-bezier(0.215, 0.61, 0.355, 1) forwards',
        'marquee': 'marquee 25s linear infinite',
      }
    },
  },
  plugins: [],
}