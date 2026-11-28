import type { Config } from 'tailwindcss'
import { CIVITAS } from './lib/brand'
import { FRAME } from './lib/frame'

// fontWeight is replaced, not extended: weights above 400 do not exist here.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    screens: { sm: '640px', md: '768px', lg: `${FRAME.desktopMin}px`, xl: '1280px' },
    borderRadius: { none: '0px', DEFAULT: '0px' },
    boxShadow: { none: 'none', DEFAULT: 'none' },
    fontWeight: { thin: '100', extralight: '200', light: '300', normal: '400' },
    extend: {
      colors: {
        base: CIVITAS.ancientStone,
        terracotta: CIVITAS.romanTerracottaGrey,
        travertine: CIVITAS.travertine,
        bronze: CIVITAS.civicBronze,
        'bronze-light': CIVITAS.bronzeLight,
        marble: CIVITAS.marbleGrey,
        'marble-light': CIVITAS.marbleLight,
        'deep-stone': CIVITAS.deepStone,
        'stone-shadow': CIVITAS.stoneShadow,
        'ancient-stone': CIVITAS.ancientStone,
        hairline: 'rgba(255,255,255,0.15)',
      },
      fontFamily: { sans: ['var(--font-montserrat)', 'Montserrat', 'sans-serif'] },
    },
  },
  corePlugins: { preflight: false },
  plugins: [],
}

export default config
