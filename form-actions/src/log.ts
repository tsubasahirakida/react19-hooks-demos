// 画面右下のログ欄とコンソールに1行出す（デモ用の仕組みで、React とは関係ない）
// ログ欄は index.html の #root の外にあるので、ここに書き足しても React の再レンダリングは起きない
const startedAt = performance.now()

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

export function setupLogPanel() {
  const list = document.getElementById('log')
  const clearButton = document.getElementById('clear-log')
  clearButton?.addEventListener('click', () => {
    if (list) list.textContent = ''
  })
}
