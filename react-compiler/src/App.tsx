import PanelMemoOnly from './PanelMemoOnly.tsx'
import PanelMemoized from './PanelMemoized.tsx'
import PanelNoCompiler from './PanelNoCompiler.tsx'
import PanelPlain from './PanelPlain.tsx'
import PanelStateDown from './PanelStateDown.tsx'

function App() {
  return (
    <main>
      <h1>第16章 React Compiler</h1>
      <p>
        第15章のアプリに React Compiler を入れました。A〜D のコードは第15章と同じです。E は A に "use no memo"
        を足して、Compiler の対象から外しています。「メモ」に1文字打ったときに、画面の下の ProductList
        の回数が増えるかを比べてください。
      </p>
      <div className="columns">
        <PanelPlain />
        <PanelMemoOnly />
        <PanelMemoized />
        <PanelStateDown />
        <PanelNoCompiler />
      </div>
    </main>
  )
}

export default App
