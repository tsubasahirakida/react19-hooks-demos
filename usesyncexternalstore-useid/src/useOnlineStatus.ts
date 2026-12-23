import { useDebugValue, useSyncExternalStore } from 'react'

// コンポーネントの外に置くので、レンダリングのたびに作り直されない
function subscribe(onStoreChange: () => void) {
  window.addEventListener('online', onStoreChange)
  window.addEventListener('offline', onStoreChange)
  return () => {
    window.removeEventListener('online', onStoreChange)
    window.removeEventListener('offline', onStoreChange)
  }
}

function getSnapshot() {
  return navigator.onLine
}

export function useOnlineStatus() {
  const isOnline = useSyncExternalStore(subscribe, getSnapshot)
  // React DevTools で、このフックの値を「オンライン」「オフライン」と表示する
  useDebugValue(isOnline ? 'オンライン' : 'オフライン')
  return isOnline
}
