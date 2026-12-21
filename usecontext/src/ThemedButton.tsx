import { useContext } from 'react'
import { ThemeContext } from './ThemeContext.ts'

type Props = {
  label: string
}

function ThemedButton({ label }: Props) {
  const theme = useContext(ThemeContext)

  console.log(`ThemedButton（${label}）をレンダリング: theme =`, theme)

  return (
    <button type="button" className={`themed-button theme-${theme}`}>
      {label}: {theme}
    </button>
  )
}

export default ThemedButton
