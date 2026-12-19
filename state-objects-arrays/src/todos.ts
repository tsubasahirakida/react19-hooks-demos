export type Todo = {
  id: string
  title: string
  done: boolean
}

// 呼ぶたびに新しい配列を作る（2つのリストが同じ配列を共有しないように）
export function createInitialTodos(): Todo[] {
  return [
    { id: crypto.randomUUID(), title: '牛乳を買う', done: false },
    { id: crypto.randomUUID(), title: '本を返す', done: true },
  ]
}
