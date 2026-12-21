export type Todo = {
  id: string
  title: string
  done: boolean
}

export type TodoAction =
  | { type: 'added'; id: string; title: string }
  | { type: 'toggled'; id: string }

export const initialTodos: Todo[] = [
  { id: 'todo-1', title: '牛乳を買う', done: false },
  { id: 'todo-2', title: '本を返す', done: true },
]

export function todosReducer(todos: Todo[], action: TodoAction): Todo[] {
  switch (action.type) {
    case 'added': {
      return [...todos, { id: action.id, title: action.title, done: false }]
    }
    case 'toggled': {
      return todos.map((todo) =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo,
      )
    }
    default: {
      // すべての type を case に書いていれば、ここの action は never 型になる
      const unknownAction: never = action
      throw new Error(`未知の action: ${JSON.stringify(unknownAction)}`)
    }
  }
}
