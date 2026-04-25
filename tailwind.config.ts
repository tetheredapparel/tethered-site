import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        mocha: '#5C3D2E',
        'mocha-dark': '#3B2214',
        fern: '#768E78',
        sage: '#A4B89A',
        honey: '#FCC88A',
        peach: '#FCAC83',
        'dusty-rose': '#E79897',
        cream: '#F5EFE0',
        sand: '#E8D8B8',
        stone: '#726B64',
      },
      fontFamily: {
        fredoka: ['"Fredoka One"', 'cursive'],
        nunito: ['"Nunito"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
