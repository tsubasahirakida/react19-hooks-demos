import { useEffect, useState } from 'react'
import { log } from './log.ts'

function Timer() {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    log('Timer: setInterval を開始')
    const id = setInterval(() => {
      setSeconds((s) => s + 1)
    }, 1000)
    return () => {
      log('Timer: clearInterval で止める')
      clearInterval(id)
    }
  }, [])

  useEffect(() => {
    document.title = `${seconds} 秒経過`
  }, [seconds])

  return (
    <div className="box">
      <h3>クリーンアップあり</h3>
      <p className="big">{seconds} 秒</p>
    </div>
  )
}

export default Timer
