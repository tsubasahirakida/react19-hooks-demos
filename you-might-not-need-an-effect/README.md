# you-might-not-need-an-effect（第12章）

『React 19 をフックから学び直す』第12章「その useEffect は要らないかも：Effect を使わずに書く7つの場面」のデモです。

第1章の `setup-vite` をコピーして、章の場面1・3・7について、Effect で書いた版（`*WithEffect.tsx`）と Effect を使わない版を並べています。レンダリングの回数は、`src/RenderCounter.tsx` の `<Profiler>` で数え、`src/log.ts` が `#root` の外の DOM（画面下の欄）に書き出します。この欄はデモ用の仕組みで、書き足しても React の再レンダリングは起きません。

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

「0 に戻す」で回数を0にしてから操作します。

- 場面1：姓か名に1文字打つと、Effect 版は2回、Effect なし版は1回増える
- 場面3：両方のコメント欄に文字を入れてからユーザーを切り替えると、どちらも空になるが、Effect 版は2回、key 版は1回増える
- 場面7：両方のスイッチを1回ずつ押すと、Effect 版は3回、イベントハンドラ版は1回増える
- `*WithEffect.tsx` の `eslint-disable-next-line` の行を消して `npm run lint` を実行すると、`react-hooks/set-state-in-effect` のエラーが出る（`ToggleWithEffect.tsx` はエラーにならない）
- `<Profiler>` の `onRender` は開発用のビルドでだけ呼ばれるので、`npm run preview` では回数が出ない
- `npx eslint . --no-inline-config --format json --output-file eslint-report.json` のあと `node scripts/effect-report.mjs` を実行すると、`eslint-disable` で止めている Effect の指摘が一覧になる（`eslint-report.json` は `.gitignore` に入れている）
