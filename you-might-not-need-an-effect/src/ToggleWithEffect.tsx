import { useEffect, useState } from 'react'

type ToggleProps = {
  onChange: (isOn: boolean) => void
}

// わざと Effect で書いた例：自分の state が変わったあとで、Effect で親に知らせている
function ToggleWithEffect({ onChange }: ToggleProps) {
  const [isOn, setIsOn] = useState(false)

  useEffect(() => {
    onChange(isOn)
  }, [isOn, onChange])

  function handleClick() {
    setIsOn(!isOn)
  }

  return (
    <button type="button" onClick={handleClick}>
      スイッチ: {isOn ? 'オン' : 'オフ'}
    </button>
  )
}

export default ToggleWithEffect
