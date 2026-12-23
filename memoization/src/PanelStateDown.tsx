import { useState } from 'react'
import NoteInput from './NoteInput.tsx'
import ProductList from './ProductList.tsx'
import { products } from './products.ts'

function PanelStateDown() {
  const [maxPrice, setMaxPrice] = useState(5000)
  const [selectedId, setSelectedId] = useState<number | null>(null)

  const visibleProducts = products.filter((product) => product.price <= maxPrice)

  return (
    <div className="box">
      <h3>D state を下ろす</h3>
      <NoteInput />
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
        label="D state を下ろす"
        items={visibleProducts}
        onSelect={(id) => setSelectedId(id)}
      />
    </div>
  )
}

export default PanelStateDown
