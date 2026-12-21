# useeffectevent（第13章）

『React 19 をフックから学び直す』第13章「useEffectEvent と依存配列の減らし方、useLayoutEffect」のデモです。

第1章の `setup-vite` をコピーして、`src/` に3つの書き方の ChatRoom（`ChatRoomThemeDep.tsx`、`ChatRoomObjectDep.tsx`、`ChatRoom.tsx`）と擬似チャット接続（`chat.ts`）、2つのツールチップ（`TooltipWithEffect.tsx`、`TooltipWithLayoutEffect.tsx`）を足しています。画面下のログ欄は `src/log.ts` が `#root` の外の DOM に書き足すデモ用の仕組みで、React とは関係ありません（同じ内容はコンソールにも出ます）。`src/slowDown.ts` は、ちらつきを見やすくするためにレンダリングをわざと遅くする関数です。

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

ログ欄の「クリア」で空にしてから操作します。

- 「theme を依存配列に入れる」：テーマを切り替えると「切断 → 接続 → 通知」が出る
- 「オブジェクトを依存配列に入れる」：メッセージ欄に1文字打つたびに「切断 → 接続」が出る。テーマを切り替えても再接続する
- 「useEffectEvent ＋ Effect の中でオブジェクトを作る」：テーマを切り替えても、文字を打っても何も出ない。ルームを変えたときだけ「切断 → 接続 → 通知」が出て、通知は今のテーマになる
- 「useEffect 版」のボタンにポインタを乗せると、ツールチップが一瞬ボタンに重なってから上に移る。「useLayoutEffect 版」は少し遅れて、最初から上に出る
- `ChatRoomObjectDep.tsx` の `eslint-disable-next-line` の行を消して `npm run lint` を実行すると、`options` オブジェクトについての `react-hooks/exhaustive-deps` の警告が出る
