import { Profiler } from 'react'
import type { ReactNode } from 'react'
import { countRender } from './log.ts'

type RenderCounterProps = {
  id: string
  children: ReactNode
}

// children がレンダリングされて DOM にコミットされるたびに、回数とかかった時間を出す（デモ用）
// <Profiler> の onRender は開発用のビルドでだけ呼ばれる
function RenderCounter({ id, children }: RenderCounterProps) {
  return (
    <Profiler
      id={id}
      onRender={(id, phase, actualDuration) => countRender(id, phase, actualDuration)}
    >
      {children}
    </Profiler>
  )
}

export default RenderCounter
