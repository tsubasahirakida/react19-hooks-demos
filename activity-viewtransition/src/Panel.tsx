import { useEffect, useState } from 'react'
import type { ChangeEvent } from 'react'
import { log } from './log.ts'

type PanelProps = {
  name: string
}

function Panel({ name }: PanelProps) {
  const [text, setText] = useState('')
  const [count, setCount] = useState(0)

  // 外のシステムに接続する代わりに、開始と停止をログに出す
  useEffect(() => {
    log(`${name}: Effect を開始`)
    return () => {
      log(`${name}: Effect を停止`)
    }
  }, [name])

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setText(e.currentTarget.value)
  }

  return (
    <div className="box">
      <h3>{name}</h3>
      <input value={text} onChange={handleChange} placeholder="ここに入力" />
      <button type="button" onClick={() => setCount((count) => count + 1)}>
        count は {count}
      </button>
    </div>
  )
}

export default Panel
