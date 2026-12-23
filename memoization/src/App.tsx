import PanelMemoOnly from './PanelMemoOnly.tsx'
import PanelMemoized from './PanelMemoized.tsx'
import PanelPlain from './PanelPlain.tsx'
import PanelStateDown from './PanelStateDown.tsx'

function App() {
  return (
    <main>
      <h1>第15章 無駄な再レンダリングを見つけて減らす</h1>
      <p>
        4つの欄は、同じ200件の商品リスト（1行 0.25 ms かかる重い部品）を表示しています。「メモ」に1文字打ったときに、画面の下の
        ProductList の回数が増えるかを比べてください。
      </p>
      <div className="columns">
        <PanelPlain />
        <PanelMemoOnly />
        <PanelMemoized />
        <PanelStateDown />
      </div>
    </main>
  )
}

export default App
