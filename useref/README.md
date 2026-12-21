# useref（第10章）

『React 19 をフックから学び直す』第10章「useRef：再レンダリングを起こさない値と DOM の参照」のデモです。

第1章の `setup-vite` をコピーして、`src/` に次のコンポーネントを足しています。

- `RefVsState.tsx`：ref と state のカウントのずれ
- `Stopwatch.tsx`：タイマーの ID を ref に入れるストップウォッチ
- `FocusForm.tsx`、`TextField.tsx`、`ClearableInput.tsx`：DOM へのフォーカス、ref を props で渡す、`useImperativeHandle`、Fragment の ref
- `RefCallbackLog.tsx`：ref コールバックとクリーンアップのログ

## 動かし方

```bash
npm install
npm run dev
```

## 見るところ

ログはブラウザの開発者ツールのコンソールに出ます。

- 「ref を +1」を3回押すと、コンソールには 1、2、3 と出るが、画面は変わらず、レンダリングのログも出ない。続けて「state を +1」を押すと、画面の「レンダー中に読んだ ref」が一度に 3 になる
- ストップウォッチの「スタート」「ストップ」は、タイマーの ID を ref に入れて止めている
- フォーカスのボタンは、どれもイベントハンドラから DOM の `focus()` を呼んでいる。「メモを消してフォーカス」は、`useImperativeHandle` で見せた `clear()` を呼ぶ
- ページを開いた直後、ref コールバックのログが「付いた」「外れた」「付いた」の3行出る（StrictMode）。「再レンダリングする」を押すと「外れた」「付いた」、「段落を消す」を押すと「外れた」が出る
- `src/RefVsState.tsx` の `eslint-disable-next-line` の行を消して `npm run lint` を実行すると、`react-hooks/refs` のエラーが出る
