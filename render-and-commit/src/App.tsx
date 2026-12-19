import Parent from './Parent.tsx'
import TeaSet from './TeaSet.tsx'

function App() {
  return (
    <main>
      <h1>第5章 レンダーとコミット</h1>
      <p>
        モード: <code>{import.meta.env.MODE}</code>
      </p>
      <p>
        DOM が実際に書き換わった場所が黄色く光ります。どのコンポーネントがレンダリングされたかは、コンソールで確かめられます。
      </p>
      <Parent />
      <TeaSet />
    </main>
  )
}

export default App
