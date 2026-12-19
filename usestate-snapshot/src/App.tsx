import { useState } from 'react'
import MessageForm from './MessageForm.tsx'

function App() {
  const [count, setCount] = useState(0)
  const [logs, setLogs] = useState<string[]>([])

  // コンポーネント関数が呼ばれるたびに出るログ（StrictMode で2行ずつ出る）
  console.log('App をレンダリング: count =', count)

  function addLog(line: string) {
    setLogs((logs) => [...logs, line])
  }

  function handlePlusThreeWithValue() {
    setCount(count + 1)
    setCount(count + 1)
    setCount(count + 1)
    addLog(`count + 1 を3回: このハンドラの count は ${count}`)
  }

  function handlePlusThreeWithUpdater() {
    setCount((c) => c + 1)
    setCount((c) => c + 1)
    setCount((c) => c + 1)
    addLog(`c => c + 1 を3回: このハンドラの count は ${count}`)
  }

  function handlePlusFiveLater() {
    setCount(count + 5)
    setTimeout(() => {
      addLog(`+5 の3秒後: このハンドラの count は ${count}`)
    }, 3000)
  }

  function handleReset() {
    setCount(0)
    setLogs([])
  }

  return (
    <main>
      <h1>第4章 useState とスナップショット</h1>
      <p className="count">count: {count}</p>
      <div className="buttons">
        <button type="button" onClick={handlePlusThreeWithValue}>
          +3（count + 1 を3回）
        </button>
        <button type="button" onClick={handlePlusThreeWithUpdater}>
          +3（c =&gt; c + 1 を3回）
        </button>
        <button type="button" onClick={handlePlusFiveLater}>
          +5 して3秒後にログ
        </button>
        <button type="button" onClick={handleReset}>
          リセット
        </button>
      </div>
      <h2>ハンドラの中で読んだ count</h2>
      <ol className="logs">
        {/* 末尾に足すだけで、li に入力欄も state もないので、index でもずれない */}
        {logs.map((line, index) => (
          <li key={index}>{line}</li>
        ))}
      </ol>
      <p>
        レンダリングの回数は、ブラウザの開発者ツールのコンソールで確かめられます。
      </p>
      <hr />
      <MessageForm />
    </main>
  )
}

export default App
