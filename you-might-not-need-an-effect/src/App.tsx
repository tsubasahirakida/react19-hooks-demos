import FullName from './FullName.tsx'
import FullNameWithEffect from './FullNameWithEffect.tsx'
import KeyResetSection from './KeyResetSection.tsx'
import LightPanel from './LightPanel.tsx'
import LightPanelWithEffect from './LightPanelWithEffect.tsx'
import RenderCounter from './RenderCounter.tsx'

function App() {
  return (
    <main>
      <h1>第12章 その useEffect は要らないかも</h1>
      <p>
        左が Effect で書いた版、右が Effect を使わない版です。画面の下に、それぞれのレンダリング回数が出ます。
      </p>

      <section>
        <h2>場面1：props や state から計算できる値</h2>
        <div className="columns">
          <RenderCounter id="場面1 Effect 版">
            <FullNameWithEffect />
          </RenderCounter>
          <RenderCounter id="場面1 Effect なし版">
            <FullName />
          </RenderCounter>
        </div>
      </section>

      <KeyResetSection />

      <section>
        <h2>場面7：親に state の変化を知らせる</h2>
        <div className="columns">
          <RenderCounter id="場面7 Effect 版">
            <LightPanelWithEffect />
          </RenderCounter>
          <RenderCounter id="場面7 イベントハンドラ版">
            <LightPanel />
          </RenderCounter>
        </div>
      </section>
    </main>
  )
}

export default App
