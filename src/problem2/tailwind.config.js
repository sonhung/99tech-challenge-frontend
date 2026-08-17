import themeConfig from './src/constant/theme';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: themeConfig.colors.primary,
        'primary-hover': themeConfig.colors.primaryHover,
        disabled: themeConfig.colors.disabled,
      },
      textColor: {
        'color-primary': themeConfig.colors.primary,
      },
    },
  },
  plugins: [],
};
