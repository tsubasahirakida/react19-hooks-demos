import { useState } from 'react'

function readValue<T>(key: string, initialValue: T): T {
  const saved = localStorage.getItem(key)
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
  // 最初のレンダリングで1回だけ localStorage から読む
  const [value, setValue] = useState(() => readValue(key, initialValue))

  console.log(`useLocalStorage を実行: key = ${key}, value =`, value)

  function setStoredValue(nextValue: T) {
    setValue(nextValue)
    localStorage.setItem(key, JSON.stringify(nextValue))
  }

  return [value, setStoredValue] as const
}
