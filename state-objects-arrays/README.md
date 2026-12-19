# state-objects-arrays（第6章）

『React 19 をフックから学び直す』第6章「オブジェクトと配列の state：push しても画面が変わらない理由」のデモです。

第1章の `setup-vite` をコピーして、`src/` に push 版とコピー版の Todo リスト（`PushTodoList.tsx`、`CopyTodoList.tsx`）と、オブジェクトの state のフォーム（`ProfileForm.tsx`）を足しています。

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

- push 版の入力欄に文字を打ち、「追加」を2回押しても、画面の件数は2のまま。コンソールには `渡す配列は今の state と同じ？ true` が出る
- 続けて push 版の入力欄に1文字足すと、押した回数分の Todo が急に表示される（入力欄の state の更新で再レンダリングされるため）
- コピー版の「追加」はすぐに件数が増え、入力欄が空になる。コンソールには `false` が出る
- コピー版のチェックボックス、「削除」、「逆順にする」、「未完了を上にする」は、どれも新しい配列を set している
- フォームの名前を変えると「最初のオブジェクトと同じ？」が `false` になり、市区町村を変えると「address は同じ？」も `false` になる
