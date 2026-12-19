# usereducer（第8章）

『React 19 をフックから学び直す』第8章「useReducer：更新のロジックをコンポーネントの外に出す」のデモです。

第1章の `setup-vite` をコピーして、`src/` に reducer と action の型（`todosReducer.ts`）、入力欄（`AddTodo.tsx`）を足し、`App.tsx` で Todo を `useReducer` で持っています。

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

- 「追加」、チェックボックス、「削除」、「完了したものを消す」を押すと、「dispatch した action」に action が1行ずつ増える
- コンソールには、1回の操作で `todosReducer を実行` が2行と `App をレンダリング` が2行出る（StrictMode で reducer もコンポーネントも2回呼ばれる。レンダリングは1回）
- 入力欄に文字を打っても、`App` と reducer のログは出ない（入力欄の state は `AddTodo` にある）
- `src/todosReducer.ts` の `TodoAction` に種類を足して case を書かずに `npm run build` を実行すると、`default` の `never` の行が型エラーになる
