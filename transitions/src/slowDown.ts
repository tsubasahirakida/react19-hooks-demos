// 重いコンポーネントの代わりに、わざとレンダリングを遅くする（デモ用）
export function slowDown(ms: number) {
  const start = performance.now()
  while (performance.now() - start < ms) {
    // 何もしないで待つ
  }
}
