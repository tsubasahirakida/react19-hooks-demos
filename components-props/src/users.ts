export type User = {
  id: number
  name: string
  role: string
  color: string
}

export const users: User[] = [
  { id: 1, name: '佐藤', role: 'デザイナー', color: '#e07a5f' },
  { id: 2, name: '鈴木', role: 'エンジニア', color: '#3d85c6' },
  { id: 3, name: '高橋', role: 'PM', color: '#81b29a' },
]
