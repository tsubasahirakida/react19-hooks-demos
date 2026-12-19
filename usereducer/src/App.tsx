import { useReducer, useState } from 'react'
import AddTodo from './AddTodo.tsx'
import { initialTodos, todosReducer } from './todosReducer.ts'
import type { TodoAction } from './todosReducer.ts'

function App() {
  const [todos, dispatch] = useReducer(todosReducer, initialTodos)
  // 画面に出す action のログ（デモ用）
  const [actionLog, setActionLog] = useState<TodoAction[]>([])

  console.log('App をレンダリング: todos.length =', todos.length)

  function dispatchAndLog(action: TodoAction) {
    dispatch(action)
    setActionLog((log) => [...log, action])
  }

  function handleAdd(title: string) {
    // ID はイベントハンドラで作り、action に入れて渡す（reducer は純粋にする）
    dispatchAndLog({ type: 'added', id: crypto.randomUUID(), title })
  }

  function handleToggle(id: string) {
    dispatchAndLog({ type: 'toggled', id })
  }

  function handleDelete(id: string) {
    dispatchAndLog({ type: 'deleted', id })
  }

  function handleClearDone() {
    dispatchAndLog({ type: 'cleared_done' })
  }

  return (
    <main>
      <h1>第8章 useReducer</h1>
      <AddTodo onAdd={handleAdd} />
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <label>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => handleToggle(todo.id)}
              />
              {todo.title}
            </label>
            <button type="button" onClick={() => handleDelete(todo.id)}>
              削除
            </button>
          </li>
        ))}
      </ul>
      <button type="button" onClick={handleClearDone}>
        完了したものを消す
      </button>
      <h2>dispatch した action</h2>
      <ol className="logs">
        {/* 末尾に足すだけなので、index でもずれない */}
        {actionLog.map((action, index) => (
          <li key={index}>{JSON.stringify(action)}</li>
        ))}
      </ol>
    </main>
  )
}

export default App
