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
        omega: {
          // Couleurs exactes du logo OMEGA
          'red-start': '#E10A17',     // Rouge début dégradé
          'red-end': '#E4087E',       // Rouge fin dégradé
          'turquoise-start': '#2AAFE5', // Turquoise début dégradé
          'turquoise-end': '#5ABCB6',   // Turquoise fin dégradé
          'navy-start': '#242E5D',      // Bleu foncé début dégradé
          'navy-end': '#2454A0',        // Bleu foncé fin dégradé
          
          // Couleurs principales pour l'usage courant
          primary: '#242E5D',         // Bleu foncé principal (navy-start)
          secondary: '#2AAFE5',       // Turquoise principal
          accent: '#E10A17',          // Rouge accent
          dark: '#1A1A2E',            // Encore plus foncé pour contraste
          light: '#FAFAFA',           // Gris très clair
          
          // Couleurs complémentaires
          'primary-light': '#2454A0',  // Version plus claire du bleu principal
          'accent-light': '#E4087E',   // Version rose du rouge
          'secondary-light': '#5ABCB6' // Version plus claire du turquoise
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
