import ProductRow from './ProductRow.tsx'
import type { Product } from './products.ts'
import RenderCounter from './RenderCounter.tsx'

type ProductListProps = {
  label: string
  items: Product[]
  onSelect: (id: number) => void
}

function ProductList({ label, items, onSelect }: ProductListProps) {
  return (
    // ProductList が呼ばれたときだけ、回数と時間を数える（デモ用）
    <RenderCounter id={label}>
      <ul className="product-list">
        {items.map((product) => (
          <ProductRow key={product.id} product={product} onSelect={onSelect} />
        ))}
      </ul>
    </RenderCounter>
  )
}

export default ProductList
