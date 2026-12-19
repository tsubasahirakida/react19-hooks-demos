# render-and-commit（第5章）

『React 19 をフックから学び直す』第5章「レンダリングの仕組み：いつ再レンダリングされ、何が DOM に反映されるか」のデモです。

第1章の `setup-vite` をコピーして、`src/` に親・子・孫のコンポーネント（`Parent.tsx`、`Child.tsx`、`Grandchild.tsx`）と、StrictMode の確認用の `TeaSet.tsx` を足しています。`src/highlightDomChanges.ts` は、DOM が書き換わった場所を黄色く光らせるデモ用の仕組みです（React とは関係ありません）。

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

- 「+1」を押すと、コンソールには Parent・Child・Grandchild のログが出るが、光るのは「count: ○」の行だけ。count が3になったときだけ Child の行も光る
- Grandchild の入力欄に文字を入れてから「+1」を押しても、文字は消えない
- 「+1」のあとに「同じ値をセット」を押すと、Parent のログだけが出て、どこも光らない。もう一度押すと何も出ない
- 「StrictMode と純粋性」の欄では、開発中は ImpureCup が 2、4、6 人目、Cup が 1、2、3 人目と表示される
- `npm run build` のあと `npm run preview` で開くと、ログは1回ずつになり、ImpureCup も 1、2、3 人目になる
- `src/TeaSet.tsx` の `eslint-disable-next-line` の行を消して `npm run lint` を実行すると、`react-hooks/globals` のエラーが出る
