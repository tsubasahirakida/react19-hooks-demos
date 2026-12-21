import { useState } from 'react'

function RefCallbackLog() {
  const [show, setShow] = useState(true)
  const [count, setCount] = useState(0)

  return (
    <section className="box">
      <h2>ref コールバックとクリーンアップ</h2>
      <button type="button" onClick={() => setShow(!show)}>
        {show ? '段落を消す' : '段落を出す'}
      </button>
      <button type="button" onClick={() => setCount(count + 1)}>
        再レンダリングする（{count}）
      </button>
      {show && (
        <p
          className="target"
          ref={(node) => {
            console.log('ref コールバック: 付いた', node?.tagName)
            return () => {
              console.log('クリーンアップ: 外れた', node?.tagName)
            }
          }}
        >
          ref コールバックを付けた段落
        </p>
      )}
    </section>
  )
}

export default RefCallbackLog
