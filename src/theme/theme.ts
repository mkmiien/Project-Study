import { createTheme } from '@mantine/core'

export const theme = createTheme({
  fontFamily: 'Sora, sans-serif',
  primaryColor: 'black',
  colors: {
    white: [
      '#FFFFFF',
      '#E6E6E6',
      '#CCCCCC',
      '#BFBFBF',
      '#B3B3B3',
      '#A6A6A6',
      '#999999',
      '#8C8C8C',
      '#808080',
      '#666666',
      '#4D4D4D',
    ],
    black: [
      '#000000',
      '#0F0F0F',
      '#1A1A1A',
      '#1F1F1F',
      '#262626',
      '#333333',
      '#404040',
      '#4C4C4C',
      '#666666',
      '#0b0b0b',
      '#020202',
    ],
    black_1: [
      '#141414',
      '#161616',
      '#',
      '#',
      '#',
      '#',
      '#',
      '#',
      '#',
      '#',
      '#',
    ],
  },

  shadows: {
    md: '1px 1px 3px rgba(0, 0, 0, .25)',
    xl: '5px 5px 3px rgba(0, 0, 0, .25)',
  },

  headings: {
    sizes: {
      h1: { fontSize: '36px' },
    },
  },
})
