import type { Product } from './products.ts'
import { slowDown } from './slowDown.ts'

type ProductRowProps = {
  product: Product
  onSelect: (id: number) => void
}

function ProductRow({ product, onSelect }: ProductRowProps) {
  // 1行のレンダリングに 0.25 ms かかる、重い部品の代わり
  slowDown(0.25)

  return (
    <li>
      <button type="button" onClick={() => onSelect(product.id)}>
        {product.name}（{product.price} 円）
      </button>
    </li>
  )
}

export default ProductRow
