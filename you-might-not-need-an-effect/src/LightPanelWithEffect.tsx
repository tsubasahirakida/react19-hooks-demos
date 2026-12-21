import { useState } from 'react'
import ToggleWithEffect from './ToggleWithEffect.tsx'

function LightPanelWithEffect() {
  const [lightOn, setLightOn] = useState(false)

  return (
    <div className="box">
      <h3>Effect 版</h3>
      <ToggleWithEffect onChange={(isOn) => setLightOn(isOn)} />
      <p>親が知っている照明: {lightOn ? 'オン' : 'オフ'}</p>
    </div>
  )
}

export default LightPanelWithEffect
