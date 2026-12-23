import { useState } from 'react'
import MemoProductList from './MemoProductList.tsx'
import { products } from './products.ts'

function PanelMemoOnly() {
  const [note, setNote] = useState('')
  const [maxPrice, setMaxPrice] = useState(5000)
  const [selectedId, setSelectedId] = useState<number | null>(null)

  // レンダリングのたびに、新しい配列ができる
  const visibleProducts = products.filter((product) => product.price <= maxPrice)

  return (
    <div className="box">
      <h3>B memo だけ</h3>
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
      {/* レンダリングのたびに、新しい関数ができる */}
      <MemoProductList
        label="B memo だけ"
        items={visibleProducts}
        onSelect={(id) => setSelectedId(id)}
      />
    </div>
  )
}

export default PanelMemoOnly
