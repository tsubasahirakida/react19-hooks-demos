# react-compiler（第16章）

『React 19 をフックから学び直す』第16章「React Compiler：手でメモ化しなくてよくなった仕組み」のデモです。

第15章の `memoization` をコピーして、React Compiler を入れています。A〜D のコンポーネントは第15章と同じコードです。E（`src/PanelNoCompiler.tsx`）は A に `"use no memo"` を足して、Compiler の対象から外しています。

Compiler の設定は `vite.config.ts` にあります（`npm create vite@latest <folder> -- --template react-compiler-ts --eslint` で作られる設定と同じ形です）。

```bash
npm install -D @rolldown/plugin-babel @babel/core babel-plugin-react-compiler @types/babel__core
```

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

「0 に戻す」で回数を0にしてから操作します。

- 「メモ」に1文字打つ：A〜D は ProductList の回数が増えない。E だけ1回増える（開発中は約120 ms）
- 商品を1つ選ぶ：A〜D は増えない。E だけ1回増える
- 上限を変える：5つとも1回増える（表示する商品が変わるので、これは必要なレンダリング）
- `npm run dev` の開発サーバで `http://localhost:5173/src/PanelPlain.tsx` を開くと、Compiler が変換したあとのコードが見える（`PanelNoCompiler.tsx` は変換されていない）
