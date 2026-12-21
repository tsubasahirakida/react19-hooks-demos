# usecontext（第9章）

『React 19 をフックから学び直す』第9章「useContext：props のバケツリレーをやめる」のデモです。

第1章の `setup-vite` をコピーして、`src/` にテーマ切り替え（`ThemeContext.ts`、`ThemeProvider.tsx`、`Layout.tsx`、`Sidebar.tsx`、`ThemedButton.tsx`、`ThemeLabel.tsx`、`ThemeToggle.tsx`）と、reducer と Context を組み合わせた Todo（`todosReducer.ts`、`TodosContext.ts`、`TodosProvider.tsx`、`AddTodo.tsx`、`TodoList.tsx`）を足しています。reducer は、第8章 `usereducer` の `todosReducer` から、action を `added` と `toggled` の2つに減らしたものです。

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

コンソールに、レンダリングされたコンポーネントのログが出ます（StrictMode で2行ずつ）。

- 「テーマを切り替える」を押すと、ThemeProvider、ThemeLabel、ThemedButton のログだけが出る。テーマを読んでいない Layout、Sidebar、ThemeToggle のログは出ない
- 「App の state を変える」を押すと、App から下のすべてのコンポーネントのログが出る
- Sidebar の「いつも dark」のボタンは、テーマを切り替えても dark のまま
- Todo の追加とチェックは、props を渡さずに Context 経由で reducer の dispatch を呼んでいる
