import { useDeferredValue, useState } from 'react'
import type { ChangeEvent } from 'react'
import SlowList from './SlowList.tsx'
import { log } from './log.ts'

function DeferredFilter() {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const isStale = query !== deferredQuery

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    log(`入力: "${e.currentTarget.value}"`)
    setQuery(e.currentTarget.value)
  }

  return (
    <div className="box">
      <h3>useDeferredValue</h3>
      <input value={query} onChange={handleChange} placeholder="例: red" />
      {isStale && <span> 更新中…</span>}
      <div style={{ opacity: isStale ? 0.5 : 1 }}>
        <SlowList query={deferredQuery} />
      </div>
    </div>
  )
}

export default DeferredFilter
