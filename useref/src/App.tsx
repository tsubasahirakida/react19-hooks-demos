import FocusForm from './FocusForm.tsx'
import RefCallbackLog from './RefCallbackLog.tsx'
import RefVsState from './RefVsState.tsx'
import Stopwatch from './Stopwatch.tsx'

function App() {
  return (
    <main>
      <h1>第10章 useRef</h1>
      <p>
        ログはブラウザの開発者ツールのコンソールに出ます（StrictMode
        で、レンダリングのログは2行ずつ出ます）。
      </p>
      <RefVsState />
      <Stopwatch />
      <FocusForm />
      <RefCallbackLog />
    </main>
  )
}

export default App
