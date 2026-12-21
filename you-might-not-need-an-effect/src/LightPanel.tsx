import { useState } from 'react'
import Toggle from './Toggle.tsx'

function LightPanel() {
  const [lightOn, setLightOn] = useState(false)

  return (
    <div className="box">
      <h3>イベントハンドラ版</h3>
      <Toggle onChange={(isOn) => setLightOn(isOn)} />
      <p>親が知っている照明: {lightOn ? 'オン' : 'オフ'}</p>
    </div>
  )
}

export default LightPanel
