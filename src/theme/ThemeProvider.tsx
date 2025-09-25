import { MantineProvider } from '@mantine/core'
import type { PropsWithChildren } from 'react'
import { theme } from './theme'

export const ThemeProvider: React.FC<PropsWithChildren> = ({ children }) => {
  return <MantineProvider theme={theme}>{children}</MantineProvider>
}
