module.exports = {
  purge: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      colors: {
        blueCustom: {
          light: '#00a3f4',
          DEFAULT: '#006A9F',
          dark: '#00314a'
        },
        greenCustom: {
          light: '#00f6eb',
          DEFAULT: '#00A19A',
          dark: '#004c49',
        },
        grayCustom: {
          DEFAULT: '#878787',
        },
      },
      fill: theme => ({
        'red': theme('colors.red.500'),
        'green': theme('colors.green.500'),
        'blue': theme('colors.blue.500'),
        'gray': theme('colors.gray.800'),
        'yellow': theme('colors.yellow.800')
      }),
      maxHeight: {
        '0': '0',
        '100': '23rem',
        '105': '24rem',
        '110': '35rem',
        'full': '100%',
       },
      backgroundImage: theme => ({
        'search': "url('/search.svg')",
        'primer-fondo': "url('/primero.jpg')",
        'segundo-fondo': "url('/segundo.jpg')",
        'tercer-fondo': "url('/tercero.jpg')",
        'cuarto-fondo': "url('/cuarto.jpg')",
        'logo': "url('/logo.svg')",
      }),
      fontFamily: {
        body: ['Helvetica']
      }
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
}