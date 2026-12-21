import { useLayoutEffect, useRef, useState } from 'react'
import { log } from './log.ts'
import { slowDown } from './slowDown.ts'

type TooltipProps = {
  targetRect: DOMRect
  text: string
}

function TooltipWithLayoutEffect({ targetRect, text }: TooltipProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [tooltipHeight, setTooltipHeight] = useState(0)

  useLayoutEffect(() => {
    const { height } = ref.current!.getBoundingClientRect()
    log(`useLayoutEffect 版: 高さ ${height}px を測った`)
    setTooltipHeight(height)
  }, [])

  slowDown(200)

  // 高さが分かるまでは 0 として計算するので、最初はボタンに重なる位置になる
  const top = targetRect.top - tooltipHeight - 8

  return (
    <div ref={ref} className="tooltip" style={{ left: targetRect.left, top }}>
      {text}
    </div>
  )
}

export default TooltipWithLayoutEffect
