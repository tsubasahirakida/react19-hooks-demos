# useeffect（第11章）

『React 19 をフックから学び直す』第11章「useEffect：外部のシステムと同期する」のデモです。

第1章の `setup-vite` をコピーして、`src/` にタイマー（`Timer.tsx`、`LeakyTimer.tsx`）、擬似チャット接続（`ChatRoom.tsx`、`chat.ts`）、擬似 API からの取得（`Profile.tsx`、`ProfileWithoutIgnore.tsx`、`api.ts`）を足しています。画面下のログ欄は `src/log.ts` が `#root` の外の DOM に書き足すデモ用の仕組みで、React とは関係ありません（同じ内容はコンソールにも出ます）。

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

- 「タイマーを表示する」をオンにすると、ログに Timer の「開始 → 止める → 開始」が出る。クリーンアップのない LeakyTimer は1秒に2ずつ増える（開発中だけ）
- 「ChatRoom を表示する」をオンにすると、ログに「接続 → 切断 → 接続」が出る。ルームを変えると「古いルームから切断 → 新しいルームに接続」、オフにすると「切断」が出る
- ユーザーを一度「鈴木」にして表示を待ってから、「佐藤（2 秒かかる）」に変え、1秒以内に「鈴木」に戻すと、ignore なしの側だけ最後に佐藤が表示される
- タイマーの表示中は、ブラウザのタブのタイトルが「○ 秒経過」に変わる
- `npm run build` のあと `npm run preview` で開くと、接続のログは1回だけになり、LeakyTimer も1秒に1ずつ増える
