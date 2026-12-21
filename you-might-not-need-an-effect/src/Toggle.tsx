import { useState } from 'react'

type ToggleProps = {
  onChange: (isOn: boolean) => void
}

function Toggle({ onChange }: ToggleProps) {
  const [isOn, setIsOn] = useState(false)

  function handleClick() {
    const nextIsOn = !isOn
    // 自分の state の更新と、親への通知を、同じイベントの中で行う
    setIsOn(nextIsOn)
    onChange(nextIsOn)
  }

  return (
    <button type="button" onClick={handleClick}>
      スイッチ: {isOn ? 'オン' : 'オフ'}
    </button>
  )
}

export default Toggle
