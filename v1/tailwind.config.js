module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  
  theme: {
    screens: {
      'custom': {'raw': '(max-width: 1168px )'},
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
      '3xl' : '1800px',
      '4xl' : '2000px',
      '5xl' : '2300px',
    },
    colors: {
      "allotrix-bg": "#242529",
      "allotrix-text": "#CDCDCD",
      "allotrix-std": "#EF4036",
      "allotrix-setup": "#313236"
    },

    fontFamily: {
      "allotrix-font": ['Poppins', 'sans-serif'],
      "allotrix-font-secondary": ['Montserrat', 'sans-serif']
    },
  },

  plugins: [],
}




