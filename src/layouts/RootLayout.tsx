import { ThemeProvider } from '@/contexts/theme'
import { Outlet } from 'react-router'

export function RootLayout() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Outlet />
    </ThemeProvider>
  )
}
