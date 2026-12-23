import { log } from './log.ts'

// このファイルが読み込まれた（モジュールが評価された）ときに1回だけ出る
log('HelpPanel.tsx のコードを読み込んだ')

function HelpPanel() {
  return (
    <div className="box">
      <h3>ヘルプ</h3>
      <p>このパネルのコードは、初めて表示するときに読み込まれます。</p>
    </div>
  )
}

export default HelpPanel
