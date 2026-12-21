import { useReducer } from 'react'
import type { ReactNode } from 'react'
import { initialTodos, todosReducer } from './todosReducer.ts'
import { TodosContext, TodosDispatchContext } from './TodosContext.ts'

type Props = {
  children: ReactNode
}

function TodosProvider({ children }: Props) {
  const [todos, dispatch] = useReducer(todosReducer, initialTodos)

  return (
    <TodosContext value={todos}>
      <TodosDispatchContext value={dispatch}>{children}</TodosDispatchContext>
    </TodosContext>
  )
}

export default TodosProvider
