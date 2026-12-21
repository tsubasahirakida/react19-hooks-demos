import { useEffect, useState } from 'react'
import { log } from './log.ts'

// わざとクリーンアップを書いていない例
function LeakyTimer() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    log('LeakyTimer: setInterval を開始')
    setInterval(() => {
      setSeconds((s) => s + 1)
    }, 1000)
  }, [])

  return (
    <div className="box">
      <h3>クリーンアップなし</h3>
      <p className="big">{seconds} 秒</p>
    </div>
  )
}

export default LeakyTimer
