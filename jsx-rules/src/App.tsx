import { useState } from 'react'

type Fruit = {
  id: number
  name: string
}

const initialFruits: Fruit[] = [
  { id: 1, name: 'りんご' },
  { id: 2, name: 'バナナ' },
  { id: 3, name: 'みかん' },
]

const extraNames = ['ぶどう', 'もも', 'なし', 'かき', 'いちご']

function App() {
  const [fruits, setFruits] = useState(initialFruits)
  const addedCount = fruits.length - initialFruits.length

  function handleAdd() {
    const newFruit: Fruit = {
      // 削除しないので length + 1 でも重複しない
      id: fruits.length + 1,
      name: extraNames[addedCount % extraNames.length],
    }
    // 先頭に1つ足した新しい配列を渡す（配列の state の更新は第6章）
    setFruits([newFruit, ...fruits])
  }

  function handleReverse() {
    // 元の配列は変えずに、逆順のコピーを返す（reverse は元の配列を書き換える。第6章）
    setFruits(fruits.toReversed())
  }

  return (
    <main>
      <h1>第2章 JSX のルール</h1>
      <p>左右の入力欄にメモを書いてから、ボタンを押してください。</p>
      <div className="buttons">
        <button type="button" onClick={handleAdd}>
          先頭に追加
        </button>
        <button type="button" onClick={handleReverse}>
          逆順にする
        </button>
      </div>

      <p>&& の左が数値: {addedCount && `${addedCount} 個追加しました`}</p>
      <p>&& の左が真偽値: {addedCount > 0 && `${addedCount} 個追加しました`}</p>

      <div className="lists">
        <section>
          <h2>key に index</h2>
          <ul>
            {fruits.map((fruit, index) => (
              <li key={index}>
                <label>
                  <code>key={index}</code> {fruit.name}
                  <input placeholder="メモ" />
                </label>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2>key に id</h2>
          <ul>
            {fruits.map((fruit) => (
              <li key={fruit.id}>
                <label>
                  <code>key={fruit.id}</code> {fruit.name}
                  <input placeholder="メモ" />
                </label>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  )
}

export default App
