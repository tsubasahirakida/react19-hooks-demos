import { Profiler } from 'react'
import type { ReactNode } from 'react'
import { countRender } from './log.ts'

type RenderCounterProps = {
  id: string
  children: ReactNode
}

// children がレンダリングされて DOM にコミットされるたびに、回数を数える（デモ用）
// <Profiler> の onRender は開発用のビルドでだけ呼ばれる（第15章）
function RenderCounter({ id, children }: RenderCounterProps) {
  return (
    <Profiler id={id} onRender={(id, phase) => countRender(id, phase)}>
      {children}
    </Profiler>
  )
}

export default RenderCounter
