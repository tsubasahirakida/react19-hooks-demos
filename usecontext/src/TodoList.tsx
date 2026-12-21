import { useTodos, useTodosDispatch } from './TodosContext.ts'

function TodoList() {
  const todos = useTodos()
  const dispatch = useTodosDispatch()

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <label>
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => dispatch({ type: 'toggled', id: todo.id })}
            />
            {todo.title}
          </label>
        </li>
      ))}
    </ul>
  )
}

export default TodoList
