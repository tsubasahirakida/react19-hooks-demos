// サーバの API の代わり。id ごとに、結果が返るまでの時間を変えている
import { log } from './log.ts'

export type User = {
  id: number
  name: string
  delay: number
}

export const users: User[] = [
  { id: 1, name: '佐藤', delay: 2000 },
  { id: 2, name: '鈴木', delay: 500 },
  { id: 3, name: '高橋', delay: 1000 },
  { id: 4, name: '田中（失敗する）', delay: 1000 },
]

export function fetchUser(id: number): Promise<User> {
  const user = users.find((user) => user.id === id)!
  log(`fetchUser: id=${id} の取得を開始`)
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 4) {
        log(`fetchUser: id=${id} の取得に失敗`)
        reject(new Error(`id=${id} のユーザーを取得できませんでした`))
        return
      }
      log(`fetchUser: id=${id} の取得が完了`)
      resolve(user)
    }, user.delay)
  })
}
