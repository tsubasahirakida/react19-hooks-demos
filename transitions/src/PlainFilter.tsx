import { useState } from 'react'
import type { ChangeEvent } from 'react'
import SlowList from './SlowList.tsx'
import { log } from './log.ts'

function PlainFilter() {
  const [query, setQuery] = useState('')

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    log(`入力: "${e.currentTarget.value}"`)
    setQuery(e.currentTarget.value)
  }

  return (
    <div className="box">
      <h3>そのまま</h3>
      <input value={query} onChange={handleChange} placeholder="例: red" />
      <SlowList query={query} />
    </div>
  )
}

export default PlainFilter
