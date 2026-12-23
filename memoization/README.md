# memoization（第15章）

『React 19 をフックから学び直す』第15章「無駄な再レンダリングを見つけて減らす：Profiler、memo、useMemo、useCallback」のデモです。

第1章の `setup-vite` をコピーして、200件の商品リスト（1行 0.25 ms かかる重い部品 `ProductRow`）を4通りの書き方で並べています。`ProductList` のレンダリング回数と時間は、`src/RenderCounter.tsx` の `<Profiler>` で測り、`src/log.ts` が `#root` の外の DOM（画面下の欄）に書き出します。この欄はデモ用の仕組みで、書き足しても React の再レンダリングは起きません。

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

「0 に戻す」で回数を0にしてから操作します。

- 「メモ」に1文字打つ：A（対策なし）と B（memo だけ）は ProductList が1回増える（開発中は約120 ms）。C（memo + useMemo + useCallback）と D（state を下ろす）は増えない
- 商品を1つ選ぶ：A、B、D は1回増え、C は増えない
- 上限を変える：4つとも1回増える（表示する商品が変わるので、これは必要なレンダリング）
- `<Profiler>` の `onRender` は開発用のビルドでだけ呼ばれるので、`npm run preview` では回数が出ない
