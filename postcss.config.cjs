module.exports = {
  plugins: {
    'postcss-pxtorem': {
      rootValue({ file }) {
        return 75;
      },
      unitPrecision: 5,
      propList: ['*'],
      selectorBlackList: ['html'],
      replace: true,
      mediaQuery: false,
      minPixelValue: 2,
      exclude: /react-vant/i,
    },
    'tailwindcss/nesting': {},
    'postcss-nested': {},
    tailwindcss: {},
    autoprefixer: {},
  },
};
