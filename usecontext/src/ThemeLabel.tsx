import { useContext } from 'react'
import { ThemeContext } from './ThemeContext.ts'

function ThemeLabel() {
  const theme = useContext(ThemeContext)

  console.log('ThemeLabel をレンダリング: theme =', theme)

  return (
    <p>
      今のテーマ: <code>{theme}</code>
    </p>
  )
}

export default ThemeLabel
