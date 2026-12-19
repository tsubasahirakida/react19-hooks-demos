import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  // コンポーネント関数が呼ばれるたびに出るログ
  console.log('App をレンダリング: count =', count)

  return (
    <main>
      <h1>第1章 Vite で React を始める</h1>
      <p>
        モード: <code>{import.meta.env.MODE}</code>
      </p>
      <button type="button" onClick={() => setCount((count) => count + 1)}>
        count は {count}
      </button>
      <p>
        ブラウザの開発者ツールでコンソールを開いてから、ボタンを押してください。
      </p>
    </main>
  )
}

export default App
