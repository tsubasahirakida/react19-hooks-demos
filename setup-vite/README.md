# setup-vite（第1章）

『React 19 をフックから学び直す』第1章「Vite と TypeScript で React を始める」のデモです。

`npm create vite@latest setup-vite -- --template react-ts --eslint` で作ったプロジェクトから、ロゴ画像とリンク集を外して最小の画面にしています。

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

- 開発中（`npm run dev`）にボタンを押すと、コンソールに `App をレンダリング` が2回ずつ出る（StrictMode）
- `npm run build` のあと `npm run preview` で開くと、画面のモードが `production` になり、ログは1回ずつになる
- `src/App.tsx` を編集して保存すると、count の値を保ったまま画面が更新される（Fast Refresh）
