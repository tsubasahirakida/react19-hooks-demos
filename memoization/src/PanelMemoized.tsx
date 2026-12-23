import { useCallback, useMemo, useState } from 'react'
import MemoProductList from './MemoProductList.tsx'
import { products } from './products.ts'

function PanelMemoized() {
  const [note, setNote] = useState('')
  const [maxPrice, setMaxPrice] = useState(5000)
  const [selectedId, setSelectedId] = useState<number | null>(null)

  // maxPrice が変わったときだけ、新しい配列を作る
  const visibleProducts = useMemo(
    () => products.filter((product) => product.price <= maxPrice),
    [maxPrice],
  )

  // 最初のレンダリングで作った関数を使い続ける
  const handleSelect = useCallback((id: number) => {
    setSelectedId(id)
  }, [])

  return (
    <div className="box">
      <h3>C memo + useMemo + useCallback</h3>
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
      <MemoProductList
        label="C memo + useMemo + useCallback"
        items={visibleProducts}
        onSelect={handleSelect}
      />
    </div>
  )
}

export default PanelMemoized
