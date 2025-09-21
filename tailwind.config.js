/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 30%, 8%)',
        surface: 'hsl(220, 20%, 12%)',
        primary: 'hsl(220, 80%, 50%)',
        accent: 'hsl(180, 70%, 45%)',
        success: 'hsl(120, 60%, 45%)',
        warning: 'hsl(35, 90%, 50%)',
        danger: 'hsl(0, 80%, 50%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 30%, 10%, 0.3)',
        'focus': '0 0 0 3px hsla(220, 80%, 50%, 0.5)',
        'modal': '0 12px 32px hsla(220, 30%, 10%, 0.5)',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}