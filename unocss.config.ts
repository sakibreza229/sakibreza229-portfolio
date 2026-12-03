import extractorPug from '@unocss/extractor-pug'
import {
  createLocalFontProcessor,
} from '@unocss/preset-web-fonts/local'
import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetWebFonts,
  presetWind3,
  transformerDirectives,
} from 'unocss'

export default defineConfig({
  shortcuts: [
    {
      'bg-base': 'bg-[#f2ecff] dark:bg-[#0c0814]',
      'color-base': 'text-[#171126] dark:text-[#f7f4ff]',
      'border-base': 'border-[#9f8ec7]/25',
    },
    [
      /^btn-(\w+)$/,
      ([_, color]) => `op50 px2.5 py1 transition-all duration-200 ease-out no-underline! hover:(op100 text-${color} bg-${color}/10) border border-base! rounded`,
    ],
  ],
  rules: [
    [
      /^slide-enter-(\d+)$/,
      ([_, n]) => ({
        '--enter-stage': n,
      }),
    ],
  ],
  presets: [
    presetIcons({
      extraProperties: {
        'display': 'inline-block',
        'height': '1.2em',
        'width': '1.2em',
        'vertical-align': 'text-bottom',
      },
    }),
    presetAttributify(),
    presetWind3(),
    presetWebFonts({
      fonts: {
        sans: 'Inter',
        mono: 'DM Mono',
        code: 'DM Mono',
        condensed: 'Roboto Condensed',
        wisper: 'Bad Script',
        ubuntu: 'Ubuntu',
      },
      processors: createLocalFontProcessor(),
    }),
  ],
  transformers: [
    transformerDirectives(),
  ],
  extractors: [
    extractorPug(),
  ],
  safelist: [
    'i-ri-menu-2-fill',
  ],
})
