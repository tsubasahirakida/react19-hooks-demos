import { fetchUser } from './api.ts'
import type { User } from './api.ts'

// id ごとに Promise を1つだけ作り、同じ id には同じ Promise を返す
const cache = new Map<number, Promise<User>>()

export function getUser(id: number): Promise<User> {
  let promise = cache.get(id)
  if (!promise) {
    promise = fetchUser(id)
    cache.set(id, promise)
  }
  return promise
}

// 失敗したときなど、次に getUser を呼んだら取り直すようにする
export function clearUser(id: number) {
  cache.delete(id)
}
