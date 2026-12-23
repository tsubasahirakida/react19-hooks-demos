import { memo } from 'react'
import ProductList from './ProductList.tsx'

// props が前回と同じなら、ProductList のレンダリングを飛ばす
const MemoProductList = memo(ProductList)

export default MemoProductList
