import { useState } from 'react'
import type { ComponentType, PointerEvent } from 'react'

type TooltipComponentProps = {
  targetRect: DOMRect
  text: string
}

type TooltipButtonProps = {
  label: string
  tooltipText: string
  Tooltip: ComponentType<TooltipComponentProps>
}

// ポインタが乗っている間だけ、ボタンの上に Tooltip を表示する
function TooltipButton({ label, tooltipText, Tooltip }: TooltipButtonProps) {
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null)

  function handlePointerEnter(e: PointerEvent<HTMLButtonElement>) {
    setTargetRect(e.currentTarget.getBoundingClientRect())
  }

  return (
    <>
      <button
        type="button"
        onPointerEnter={handlePointerEnter}
        onPointerLeave={() => setTargetRect(null)}
      >
        {label}
      </button>
      {targetRect && <Tooltip targetRect={targetRect} text={tooltipText} />}
    </>
  )
}

export default TooltipButton
