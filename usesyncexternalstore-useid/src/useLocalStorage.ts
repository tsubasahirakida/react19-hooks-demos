import { useSyncExternalStore } from 'react'
import { setLocalStorageItem, subscribeLocalStorage } from './localStorageStore.ts'

function parseValue<T>(saved: string | null, initialValue: T): T {
  if (saved === null) {
    return initialValue
  }
  try {
    return JSON.parse(saved) as T
  } catch {
    return initialValue
  }
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  // スナップショットは localStorage の文字列そのもの（文字列は Object.is で中身を比べられる）
  const saved = useSyncExternalStore(subscribeLocalStorage, () =>
    localStorage.getItem(key),
  )
  const value = parseValue(saved, initialValue)

  console.log(`useLocalStorage を実行: key = ${key}, value =`, value)

  function setStoredValue(nextValue: T) {
    setLocalStorageItem(key, JSON.stringify(nextValue))
  }

  return [value, setStoredValue] as const
}
