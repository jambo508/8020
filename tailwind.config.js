const { color, spacing, radius } = require('./src/design-system/tokens.ts');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        neutral: color.neutral,
        accent: color.accent,
        success: color.success,
        danger: color.danger,
        warning: color.warning,
      },
      spacing: Object.fromEntries(
        Object.entries(spacing).map(([key, value]) => [key, `${value}px`])
      ),
      borderRadius: Object.fromEntries(
        Object.entries(radius).map(([key, value]) => [
          key,
          value === 9999 ? '9999px' : `${value}px`,
        ])
      ),
    },
  },
  plugins: [],
};
