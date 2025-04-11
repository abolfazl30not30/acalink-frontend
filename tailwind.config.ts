// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mainBackground:"#F7FAFD",
        brandBlue: {
          hover:'#065E83',
          darkest: '#0875A4',
          DEFAULT: '#56A6C9',
          light: '#D9E7F2',
          lighter: '#EBF3FA',
        },
        brandOrange: {
          darkest: '#F7B167',
          DEFAULT: '#E7BD74',
          light: '#D0A753',
          lighter:"#FFF5E9"
        },
        brandGray: {
          darkest: '#878787',
          DEFAULT: '#AEAEB2',
          light: '#C7C7CC',
          lighter: '#E5E5EA',
          lightest: '#F7F2FA',
          placeholder:"#00000040"
        },
        brandDarkGray: {
          darkest: '#626F84',
          DEFAULT: '#718096',
          light: '#95A1B1',
        },
        brandBlack: {
          dark: '#363636',
          DEFAULT: '#595959',
        },
        brandGreen: {
          DEFAULT: '#7BB865',
          light: '#F3FFE9',
        },
        brandRed: '#F07362',
        brandPink: '#FFE9E9',
        brandPurple: '#9254DE',
      },
    },
  },
  plugins: [],
};

export default config;
