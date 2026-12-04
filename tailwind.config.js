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
          bg: "#090514",
          surface: "rgba(22, 13, 38, 0.6)",
          glass: "rgba(255, 255, 255, 0.04)",
          glassBorder: "rgba(255, 255, 255, 0.09)",
          glassBorderHover: "rgba(167, 139, 250, 0.35)",
          violet: "#8B5CF6",
          violetLight: "#A78BFA",
          violetDark: "#1E1138",
          purple: "#C084FC",
          emerald: "#34D399",
          sky: "#60A5FA",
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
        'violet-glow': '0 0 24px rgba(139, 92, 246, 0.3)',
        'rose-glow': '0 0 24px rgba(244, 63, 94, 0.3)',
        'amber-glow': '0 0 24px rgba(251, 191, 36, 0.25)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'subtle-float': 'subtleFloat 6s ease-in-out infinite',
        'shake': 'shake 0.4s ease-in-out',
        'fadeIn': 'fadeIn 0.25s ease-out',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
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
      }
    },
  },
  plugins: [],
}
