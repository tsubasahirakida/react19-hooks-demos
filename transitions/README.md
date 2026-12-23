# transitions（第18章）

『React 19 をフックから学び直す』第18章「useTransition と useDeferredValue：入力を止めずに重い更新をする」のデモです。

第1章の `setup-vite` をコピーして、`src/` に重い一覧（`SlowList.tsx`、`products.ts`）と、それを3通りで使う入力欄（`PlainFilter.tsx`、`TransitionFilter.tsx`、`DeferredFilter.tsx`）、第17章の擬似 API を `startTransition` で切り替える例（`UserSwitcher.tsx`、`UserProfile.tsx`、`userCache.ts`、`api.ts`）を足しています。画面下のログ欄は `src/log.ts` が `#root` の外の DOM に書き足すデモ用の仕組みで、React とは関係ありません（同じ内容はコンソールにも出ます）。

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

- 「そのまま」で入力欄に `red` と素早く打つと、1文字ごとに入力欄が止まり、ログに「入力」と「SlowList をコミット」が交互に出る
- 「useTransition」「useDeferredValue」で同じように打つと、入力欄は止まらず、ログには「入力」が3行続いたあとで「SlowList をコミット: "red"」が1行だけ出る。待っている間、一覧が半透明になる
- 「startTransition を使う」がオンのままユーザーを切り替えると、前のユーザーが半透明で残り、「切り替え中…」が出る。オフにすると「読み込み中…」に置き換わる
- 一覧の1回のレンダリングは、1000件 × 0.25 ms（`slowDown`）で、本番ビルドでは約0.3秒。開発中は StrictMode で各コンポーネントが2回呼ばれるので約0.6秒かかる（手元のログの時刻から）
