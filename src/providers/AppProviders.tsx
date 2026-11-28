import * as React from 'react'
import { HelmetProvider } from 'react-helmet-async'
import { MantineProvider, createTheme as createMantineTheme } from '@mantine/core'
import { Notifications } from '@mantine/notifications'
import { ThemeProvider as MuiThemeProvider, StyledEngineProvider } from '@mui/material/styles'
import { ThemeProvider, useTheme } from '@/lib/theme'
import { muiTheme } from './muiTheme'

const mantineTheme = createMantineTheme({
  fontFamily: '"Montserrat", system-ui, sans-serif',
  primaryColor: 'brand',
  colors: {
    // Accent (marjon-qizil) — Mantine 10-pog'onali shkala
    brand: [
      '#fdeeeb',
      '#fbd6ce',
      '#f7ab9c',
      '#f2806a',
      '#ed5f43',
      '#e8412c',
      '#cc3421',
      '#a3281a',
      '#7c2016',
      '#611c14',
    ],
  },
  defaultRadius: 'md',
  headings: { fontFamily: '"Cormorant Garamond", Georgia, serif' },
})

function ProviderStack({ children }: { children: React.ReactNode }) {
  const { mode } = useTheme()
  const theme = React.useMemo(() => muiTheme(mode), [mode])

  return (
    <MantineProvider theme={mantineTheme} forceColorScheme={mode}>
      <StyledEngineProvider enableCssLayer>
        <MuiThemeProvider theme={theme}>
          <Notifications position="top-right" zIndex={3000} autoClose={4000} />
          {children}
        </MuiThemeProvider>
      </StyledEngineProvider>
    </MantineProvider>
  )
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <ProviderStack>{children}</ProviderStack>
      </ThemeProvider>
    </HelmetProvider>
  )
}
