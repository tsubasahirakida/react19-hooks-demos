import MessageBoard from './MessageBoard.tsx'

function App() {
  return (
    <main>
      <h1>第20章 React 19 のフォーム</h1>
      <p>
        送信は1.5秒かかります。「失敗させる」にチェックを入れて送ると、サーバがエラーを返します。
      </p>
      <MessageBoard />
    </main>
  )
}

export default App
