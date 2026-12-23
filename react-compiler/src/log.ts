// 画面下のログ欄とコンソールに1行出す（デモ用の仕組みで、React とは関係ない）
// ログ欄は index.html の #root の外にあるので、ここに書き足しても React の再レンダリングは起きない
const startedAt = performance.now()
const renderCounts = new Map<string, number>()

export function log(message: string) {
  const seconds = ((performance.now() - startedAt) / 1000).toFixed(1)
  console.log(`[${seconds}s] ${message}`)

  const list = document.getElementById('log')
  if (!list) return
  const item = document.createElement('li')
  item.textContent = `[${seconds}s] ${message}`
  list.append(item)
  list.scrollTop = list.scrollHeight
}

// <Profiler> の onRender から呼ぶ。id ごとのレンダリング回数を数えて、かかった時間と一緒に表とログに出す
export function countRender(id: string, phase: string, actualDuration: number) {
  const count = (renderCounts.get(id) ?? 0) + 1
  renderCounts.set(id, count)
  log(`${id}: レンダリング ${count} 回目（${phase}）${actualDuration.toFixed(1)} ms`)
  showRenderCounts()
}

function showRenderCounts() {
  const table = document.getElementById('render-counts')
  if (!table) return
  table.textContent = ''
  for (const [id, count] of renderCounts) {
    const item = document.createElement('li')
    item.textContent = `${id}: ${count} 回`
    table.append(item)
  }
}

export function setupLogPanel() {
  const list = document.getElementById('log')
  const clearButton = document.getElementById('clear-log')
  clearButton?.addEventListener('click', () => {
    if (list) list.textContent = ''
    renderCounts.clear()
    showRenderCounts()
  })
}
