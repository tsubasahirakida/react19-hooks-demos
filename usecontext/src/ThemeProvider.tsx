import { useState } from 'react'
import type { ReactNode } from 'react'
import { SetThemeContext, ThemeContext } from './ThemeContext.ts'
import type { Theme } from './ThemeContext.ts'

type Props = {
  children: ReactNode
}

function ThemeProvider({ children }: Props) {
  const [theme, setTheme] = useState<Theme>('light')

  console.log('ThemeProvider をレンダリング: theme =', theme)

  return (
    <ThemeContext value={theme}>
      <SetThemeContext value={setTheme}>{children}</SetThemeContext>
    </ThemeContext>
  )
}

export default ThemeProvider
