// サーバの API の代わり。id ごとに、結果が返るまでの時間を変えている
export type User = {
  id: number
  name: string
  delay: number
}

export const users: User[] = [
  { id: 1, name: '佐藤', delay: 2000 },
  { id: 2, name: '鈴木', delay: 500 },
  { id: 3, name: '高橋', delay: 1000 },
]

export function fetchUser(id: number): Promise<User> {
  const user = users.find((user) => user.id === id)!
  return new Promise((resolve) => {
    setTimeout(() => resolve(user), user.delay)
  })
}
