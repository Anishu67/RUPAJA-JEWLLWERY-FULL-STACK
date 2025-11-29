/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx,html,css}"
  ],
  theme: {
    extend: {
      colors: {
        rupajaGold: "#D4AF37",
        rupajaMaroon: "#6E1B1B",
        rupajaCream: "#FBF2EE",
      },
      boxShadow: {
        'soft-lg': '0 10px 30px rgba(110,27,27,0.12), 0 4px 8px rgba(0,0,0,0.06)'
      },
      borderRadius: {
        xl: '1rem'
      },
      fontFamily: {
        serifEleg: ['"Playfair Display"', 'serif'],
        ui: ['Inter', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
