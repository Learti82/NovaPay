/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0a0a12",
        navy: {
          900: "#0a0a12",
          800: "#0b0e1a",
          700: "#0d1a2e",
          600: "#10233d",
        },
        accent: {
          DEFAULT: "#3B82F6",
          light: "#60A5FA",
          dark: "#1D4ED8",
        },
      },
      fontFamily: {
        heading: ['Syne', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'radial-hero': 'radial-gradient(ellipse 80% 80% at 50% -20%, #0d1a2e 0%, #0a0a12 60%)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 30px 0 rgba(59,130,246,0.35)' },
          '50%': { boxShadow: '0 0 55px 5px rgba(59,130,246,0.55)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        glow: 'glow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
