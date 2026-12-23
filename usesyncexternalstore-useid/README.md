# usesyncexternalstore-useid（第21章）

『React 19 をフックから学び直す』第21章「useSyncExternalStore と useId：外部の値を読む、ID を作る」のデモです。

第1章の `setup-vite` をコピーして、第14章の `useOnlineStatus` と `useLocalStorage` を `useSyncExternalStore` で書き直したもの（`useOnlineStatus.ts`、`useLocalStorage.ts`、`localStorageStore.ts`）と、それを使うコンポーネント（`NameField.tsx`、`StatusBar.tsx`、`SaveButton.tsx`）を置いています。

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

- 同じ key の `useLocalStorage` を使う A と B の入力欄は、A に入力すると B も同じ値になる（第14章では別々だった）
- 「保存先の key」を切り替えると、A と B がその key の値をすぐ読み直す
- 同じページを別のタブでも開いて入力すると、もう一方のタブの A と B も変わる（storage イベント）
- 入力欄の下に、`useId` が作った id（`_r_0_` のような文字列）が出る。A と B で違う id になる
- 開発者ツールの Network タブで Offline にすると、StatusBar の表示と SaveButton の両方が変わる。StackBlitz では反映されないことがあるので、そのときは手元で `npm run dev` して試す
