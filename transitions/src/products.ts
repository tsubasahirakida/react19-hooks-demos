// 色と果物を組み合わせて、1000件の商品名を作る
const colors = [
  'red', 'blue', 'green', 'yellow', 'purple', 'orange', 'pink', 'brown',
  'black', 'white', 'gray', 'gold', 'silver', 'navy', 'olive', 'lime',
  'teal', 'coral', 'ivory', 'beige', 'mint', 'plum', 'ruby', 'sky', 'sand',
]
const fruits = [
  'apple', 'banana', 'cherry', 'grape', 'lemon', 'mango', 'melon', 'peach',
  'pear', 'plum', 'kiwi', 'lime', 'fig', 'date', 'guava', 'papaya',
  'apricot', 'orange', 'berry', 'coconut', 'durian', 'lychee', 'olive',
  'quince', 'yuzu', 'persimmon', 'pomelo', 'citron', 'loquat', 'nectarine',
  'tangerine', 'raisin', 'currant', 'damson', 'medlar', 'jujube', 'longan',
  'salak', 'sapote', 'feijoa',
]

export const products = colors.flatMap((color) =>
  fruits.map((fruit) => `${color} ${fruit}`),
)
