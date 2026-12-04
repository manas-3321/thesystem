/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        system: {
          bg: "#040B1A",
          surface: "rgba(9, 24, 56, 0.6)",
          glass: "rgba(255, 255, 255, 0.04)",
          glassBorder: "rgba(56, 189, 248, 0.16)",
          glassBorderHover: "rgba(56, 189, 248, 0.45)",
          blue: "#0EA5E9",
          blueLight: "#38BDF8",
          blueBright: "#00D4FF",
          blueDark: "#0B204A",
          emerald: "#34D399",
          sky: "#38BDF8",
          amber: "#FBBF24",
          rose: "#F43F5E",
        }
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        mono: ["JetBrains Mono", "Consolas", "monospace"],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
        'blue-glow': '0 0 26px rgba(14, 165, 233, 0.35)',
        'rose-glow': '0 0 24px rgba(244, 63, 94, 0.3)',
        'amber-glow': '0 0 24px rgba(251, 191, 36, 0.25)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'subtle-float': 'subtleFloat 6s ease-in-out infinite',
        'shake': 'shake 0.4s ease-in-out',
        'fadeIn': 'fadeIn 0.25s ease-out',
        'tab-slide-right': 'tabSlideRight 0.32s cubic-bezier(0.22, 1, 0.36, 1) both',
        'tab-slide-left': 'tabSlideLeft 0.32s cubic-bezier(0.22, 1, 0.36, 1) both',
        'subtab-fade': 'subTabFade 0.24s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.9' },
        },
        subtleFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%, 60%': { transform: 'translateX(-3px)' },
          '40%, 80%': { transform: 'translateX(3px)' },
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'scale(0.98)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        tabSlideRight: {
          '0%': { opacity: '0', transform: 'translate3d(22px, 0, 0) scale(0.985)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0) scale(1)' },
        },
        tabSlideLeft: {
          '0%': { opacity: '0', transform: 'translate3d(-22px, 0, 0) scale(0.985)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0) scale(1)' },
        },
        subTabFade: {
          '0%': { opacity: '0', transform: 'translate3d(0, 8px, 0) scale(0.99)' },
          '100%': { opacity: '1', transform: 'translate3d(0, 0, 0) scale(1)' },
        },
      }
    },
  },
  plugins: [],
}
