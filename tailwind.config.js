/** @type {import('tailwindcss').Config} */
const plugin = require('tailwindcss/plugin');

/**
 * Tailwind px转换器
 * @param {*} length
 */
function withConverterToPX(length) {
  const tempTailor = {};

  if (length) {
    Array.from({ length }, (_, i) => (tempTailor[i] = `${i}px`));
  }

  return tempTailor;
}

/**
 * TailwindCSS https://tailwindcss.com/docs/installation
 */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],

  theme: {
    extend: {
      borderRadius: ({ theme }) => theme('spacing'),
      fontSize: ({ theme }) => theme('spacing'),
      lineHeight: ({ theme }) => theme('spacing'),

      colors: {
        primary: 'var(--rv-primary-color)',
      },
    },
    spacing: withConverterToPX(750),
  },
  plugins: [
    // 添加自定义组合类
    plugin(function ({ addUtilities }) {
      const flexCenter = {
        display: 'flex',
        'justify-content': 'center',
        'align-items': 'center',
      };

      const newUtilities = {
        '.flex-center': flexCenter,
      };

      addUtilities(newUtilities);
    }),
  ],
  corePlugins: {
    preflight: false,
  },
};
