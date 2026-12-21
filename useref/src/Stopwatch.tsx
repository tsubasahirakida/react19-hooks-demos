import { useRef, useState } from 'react'

function Stopwatch() {
  const [startTime, setStartTime] = useState<number | null>(null)
  const [now, setNow] = useState<number | null>(null)
  // タイマーの ID は画面に出さないので ref に入れる
  const intervalRef = useRef<number | null>(null)

  function handleStart() {
    setStartTime(Date.now())
    setNow(Date.now())

    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current)
    }
    intervalRef.current = setInterval(() => {
      setNow(Date.now())
    }, 10)
  }

  function handleStop() {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }

  let secondsPassed = 0
  if (startTime !== null && now !== null) {
    secondsPassed = (now - startTime) / 1000
  }

  return (
    <section className="box">
      <h2>ストップウォッチ</h2>
      <p className="big">{secondsPassed.toFixed(3)} 秒</p>
      <button type="button" onClick={handleStart}>
        スタート
      </button>
      <button type="button" onClick={handleStop}>
        ストップ
      </button>
    </section>
  )
}

export default Stopwatch
