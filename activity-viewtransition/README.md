# activity-viewtransition（第19章）

『React 19 をフックから学び直す』第19章「Activity と ViewTransition：隠しても state を残す、切り替えにアニメーションを付ける」のデモです。

第1章の `setup-vite` をコピーして、`src/` に、`<Activity>` で隠しても state が残るタブ（`TabsDemo.tsx`、`Panel.tsx`）と、`<ViewTransition>` と `addTransitionType` で進む・戻るの向きを変えるページ切り替え（`PageSwitcher.tsx`）を足しています。画面下のログ欄は `src/log.ts` が `#root` の外の DOM に書き足すデモ用の仕組みで、React とは関係ありません（同じ内容はコンソールにも出ます）。

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

- 「Activity で隠す」がオンのとき、パネルAに文字を入力して「パネルB」に切り替え、「パネルA」に戻すと、入力した文字と count が残る。ログには、切り替えのたびに Effect の停止と開始が出る
- オフにして同じ操作をすると、戻ったときに入力と count が空に戻る（条件分岐で消すと、state も消える）
- 「次へ」「前へ」を押すと、ページが進むときは右から、戻るときは左から入る（ViewTransition）
