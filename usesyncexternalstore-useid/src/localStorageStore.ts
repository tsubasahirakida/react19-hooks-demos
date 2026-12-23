// localStorage を、React から購読できる「ストア」として扱う
let listeners: (() => void)[] = []

export function subscribeLocalStorage(onStoreChange: () => void) {
  listeners = [...listeners, onStoreChange]
  // 別のタブで書き換えられたときは、ブラウザの storage イベントで知る
  window.addEventListener('storage', onStoreChange)
  return () => {
    listeners = listeners.filter((listener) => listener !== onStoreChange)
    window.removeEventListener('storage', onStoreChange)
  }
}

export function setLocalStorageItem(key: string, value: string) {
  localStorage.setItem(key, value)
  // 同じタブには storage イベントが届かないので、自分で知らせる
  for (const listener of listeners) {
    listener()
  }
}
