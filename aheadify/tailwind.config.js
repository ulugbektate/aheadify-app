/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0D1117',
        primary: '#1E3A8A',
        secondary: '#3B82F6',
        success: '#22C55E',
        error: '#EF4444',
      },
      boxShadow: {
        glow: '0 0 20px rgba(59, 130, 246, 0.4)',
      },
      borderRadius: {
        xl: '1rem',
      },
    },
  },
  plugins: [],
}

