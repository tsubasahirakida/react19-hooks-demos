import Sidebar from './Sidebar.tsx'
import ThemeLabel from './ThemeLabel.tsx'
import ThemeToggle from './ThemeToggle.tsx'

// テーマを使わない中間のコンポーネント。props でテーマを受け取らない
function Layout() {
  console.log('Layout をレンダリング')

  return (
    <div className="box">
      <h2>Layout</h2>
      <ThemeToggle />
      <ThemeLabel />
      <Sidebar />
    </div>
  )
}

export default Layout
