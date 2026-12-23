# form-actions（第20章）

『React 19 をフックから学び直す』第20章「React 19 のフォーム：action、useActionState、useFormStatus、useOptimistic」のデモです。

第1章の `setup-vite` をコピーして、`src/` に擬似 API（`api.ts`）、メッセージのフォーム（`MessageBoard.tsx`）、送信ボタン（`SubmitButton.tsx`）を足しています。画面下のログ欄は第11章と同じ仕組み（`log.ts`）です。

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

- 送信すると、返事を待たずにメッセージが薄い色の「（送信中）」で一覧に出て（`useOptimistic`）、ボタンが「〜を送信中…」になって押せなくなる（`useFormStatus`）。1.5秒後に成功すると、入力欄が空に戻る
- 「失敗させる」にチェックを入れて送ると、1.5秒後に「（送信中）」のメッセージが消え、エラーが出る。入力した文字は入力欄に残る
- 空のまま送ると、「メッセージを入力してください」と出る
- コンソールには、`MessageBoard` と `SubmitButton` のレンダリングのたびに `isPending` と `pending` の値が出る
