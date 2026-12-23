import { memo, useEffect } from 'react'
import { log } from './log.ts'
import { products } from './products.ts'
import { slowDown } from './slowDown.ts'

type SlowListProps = {
  query: string
}

const SlowList = memo(function SlowList({ query }: SlowListProps) {
  // 画面に反映された（コミットされた）ときだけログを出す
  useEffect(() => {
    log(`SlowList をコミット: "${query}"`)
  }, [query])

  return (
    <ul className="items">
      {products.map((product) => (
        <SlowItem key={product} product={product} query={query} />
      ))}
    </ul>
  )
})

type SlowItemProps = {
  product: string
  query: string
}

function SlowItem({ product, query }: SlowItemProps) {
  // 1件のレンダリングに 0.25 ms かかる、重い部品の代わり
  slowDown(0.25)

  // 合わなければ何も表示しない
  if (!product.includes(query)) {
    return null
  }
  return <li>{product}</li>
}

export default SlowList
