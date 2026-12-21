import { useContext } from 'react'
import { SetThemeContext } from './ThemeContext.ts'

// テーマを変える関数だけを読む。テーマの値は読まない
function ThemeToggle() {
  const setTheme = useContext(SetThemeContext)

  console.log('ThemeToggle をレンダリング')

  return (
    <button
      type="button"
      onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
    >
      テーマを切り替える
    </button>
  )
}

export default ThemeToggle
