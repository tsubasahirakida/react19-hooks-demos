# custom-hooks（第14章）

『React 19 をフックから学び直す』第14章「カスタムフック：ロジックを関数に切り出す」のデモです。

第1章の `setup-vite` をコピーして、`src/` にカスタムフック（`useLocalStorage.ts`、`useOnlineStatus.ts`）と、それを使うコンポーネント（`NameField.tsx`、`StatusBar.tsx`、`SaveButton.tsx`）を足しています。

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

- 同じ `useLocalStorage('demo-name', '')` を使う A と B の入力欄は、state が別々。A に入力しても B は変わらない
- ページを再読み込みすると、最後に入力した名前（localStorage に保存した値）が A と B の両方に出る
- コンソールには、NameField のレンダリングのたびに `useLocalStorage を実行` のログが出る（カスタムフックはコンポーネントのレンダリングの一部として実行される）
- 開発者ツールの Network タブで Offline にすると、StatusBar の表示と SaveButton の両方が変わる。StackBlitz では反映されないことがあるので、そのときは手元で `npm run dev` して試す
