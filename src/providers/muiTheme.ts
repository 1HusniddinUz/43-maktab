import { createTheme } from '@mui/material/styles'

export function muiTheme(mode: 'light' | 'dark') {
  return createTheme({
    cssVariables: true,
    palette: {
      mode,
      primary: { main: '#2e3a28' },
      secondary: { main: '#e8412c' },
      ...(mode === 'dark'
        ? { background: { default: '#1c241a', paper: '#2e3a28' } }
        : { background: { default: '#f7f5ef', paper: '#fdfcf8' } }),
    },
    typography: {
      fontFamily: '"Montserrat", system-ui, sans-serif',
    },
    shape: { borderRadius: 10 },
  })
}
