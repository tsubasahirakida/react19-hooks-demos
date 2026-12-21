import { createContext, useContext } from 'react'
import type { Dispatch } from 'react'
import type { Todo, TodoAction } from './todosReducer.ts'

// 既定値は null。実際の値は TodosProvider が渡す
export const TodosContext = createContext<Todo[] | null>(null)
export const TodosDispatchContext = createContext<Dispatch<TodoAction> | null>(
  null,
)

export function useTodos() {
  const todos = useContext(TodosContext)
  if (todos === null) {
    throw new Error('useTodos は TodosProvider の中で使ってください')
  }
  return todos
}

export function useTodosDispatch() {
  const dispatch = useContext(TodosDispatchContext)
  if (dispatch === null) {
    throw new Error('useTodosDispatch は TodosProvider の中で使ってください')
  }
  return dispatch
}
