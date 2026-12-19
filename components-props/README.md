# components-props（第3章）

『React 19 をフックから学び直す』第3章「コンポーネントと props：関数を部品に分け、型を付ける」のデモです。

第1章の `setup-vite` をコピーして、`src/` にコンポーネントのファイルを足しています。

```text
src/
├── App.tsx      親。avatarSize を Profile に渡す
├── Profile.tsx  Card の中に Avatar と役割を並べる
├── Card.tsx     title と children を受け取る枠
├── Avatar.tsx   size を省略すると 48 になる
└── users.ts     表示するデータと User 型
```

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

- 「32」「96」を押すと、App → Profile → Avatar と props が渡り、3人のアバターの大きさが変わる
- 「渡さない」を押すと、Profile が受け取る値は `undefined` になり、Avatar の size は既定値の 48 になる
- 一番下の Card には、Profile とは違う中身（文章だけ）を children として渡している
