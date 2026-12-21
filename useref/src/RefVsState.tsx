import { useRef, useState } from 'react'

function RefVsState() {
  const [stateCount, setStateCount] = useState(0)
  const refCount = useRef(0)

  console.log('RefVsState をレンダリング: stateCount =', stateCount)

  function handleRefClick() {
    // ref はふつうのオブジェクトなので、書き換えるとすぐ値が変わる
    refCount.current = refCount.current + 1
    console.log('ref を +1: refCount.current =', refCount.current)
  }

  function handleStateClick() {
    setStateCount(stateCount + 1)
  }

  return (
    <section className="box">
      <h2>ref と state</h2>
      <button type="button" onClick={handleRefClick}>
        ref を +1
      </button>
      <button type="button" onClick={handleStateClick}>
        state を +1
      </button>
      <p>
        state: <code>{stateCount}</code>
      </p>
      <p>
        {/* わざとルール違反：レンダー中に ref を読んでいる */}
        {/* eslint-disable-next-line react-hooks/refs -- デモのためにわざと違反している */}
        レンダー中に読んだ ref: <code>{refCount.current}</code>
      </p>
    </section>
  )
}

export default RefVsState
