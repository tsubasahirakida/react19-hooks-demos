export type Product = {
  id: number
  name: string
  price: number
}

// デモ用の商品データ（200件）
export const products: Product[] = Array.from({ length: 200 }, (_, i) => ({
  id: i + 1,
  name: `商品 ${i + 1}`,
  price: ((i * 37) % 50) * 100 + 100,
}))
