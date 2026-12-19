import { useState } from 'react'
import Child from './Child.tsx'

function Parent() {
  const [count, setCount] = useState(0)

  console.log('Parent をレンダリング: count =', count)

  return (
    <section className="box">
      <h2>Parent</h2>
      <p>count: {count}</p>
      <button type="button" onClick={() => setCount(count + 1)}>
        +1
      </button>
      <button type="button" onClick={() => setCount(count)}>
        同じ値をセット
      </button>
      <Child count={count} />
    </section>
  )
}

export default Parent
