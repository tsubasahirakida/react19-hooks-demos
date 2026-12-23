import { useState, useTransition } from 'react'
import type { ChangeEvent } from 'react'
import SlowList from './SlowList.tsx'
import { log } from './log.ts'

function TransitionFilter() {
  const [query, setQuery] = useState('')
  const [listQuery, setListQuery] = useState('')
  const [isPending, startTransition] = useTransition()

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const value = e.currentTarget.value
    log(`入力: "${value}"`)
    // 入力欄の state はすぐに更新する
    setQuery(value)
    // 一覧の state は Transition として更新する
    startTransition(() => {
      setListQuery(value)
    })
  }

  return (
    <div className="box">
      <h3>useTransition</h3>
      <input value={query} onChange={handleChange} placeholder="例: red" />
      {isPending && <span> 更新中…</span>}
      <div style={{ opacity: isPending ? 0.5 : 1 }}>
        <SlowList query={listQuery} />
      </div>
    </div>
  )
}

export default TransitionFilter
