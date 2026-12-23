import { useState } from 'react'
import ProductList from './ProductList.tsx'
import { products } from './products.ts'

// A と同じコードに "use no memo" を足して、この関数だけ Compiler の対象から外す
function PanelNoCompiler() {
  'use no memo'
  const [note, setNote] = useState('')
  const [maxPrice, setMaxPrice] = useState(5000)
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const visibleProducts = products.filter((product) => product.price <= maxPrice)

  return (
    <div className="box">
      <h3>E A に "use no memo"</h3>
      <label>
        メモ <input value={note} onChange={(e) => setNote(e.currentTarget.value)} />
      </label>
      <label>
        上限{' '}
        <select value={maxPrice} onChange={(e) => setMaxPrice(Number(e.currentTarget.value))}>
          <option value={5000}>すべて</option>
          <option value={3000}>3000 円</option>
          <option value={1000}>1000 円</option>
        </select>
      </label>
      <p>選んだ商品: {selectedId ?? 'なし'}</p>
      <ProductList
        label='E A に "use no memo"'
        items={visibleProducts}
        onSelect={(id) => setSelectedId(id)}
      />
    </div>
  )
}

export default PanelNoCompiler
