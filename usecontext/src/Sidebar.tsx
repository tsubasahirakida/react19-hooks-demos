import { ThemeContext } from './ThemeContext.ts'
import ThemedButton from './ThemedButton.tsx'

function Sidebar() {
  console.log('Sidebar をレンダリング')

  return (
    <div className="box">
      <h3>Sidebar</h3>
      <ThemedButton label="上のテーマに従う" />
      {/* この中だけ、いちばん近い ThemeContext が 'dark' になる */}
      <ThemeContext value="dark">
        <ThemedButton label="いつも dark" />
      </ThemeContext>
    </div>
  )
}

export default Sidebar
