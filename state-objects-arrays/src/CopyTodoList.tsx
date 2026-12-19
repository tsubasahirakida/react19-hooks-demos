import { useState } from 'react'
import { createInitialTodos } from './todos.ts'
import type { Todo } from './todos.ts'

function CopyTodoList() {
  const [todos, setTodos] = useState(createInitialTodos)
  const [title, setTitle] = useState('')

  console.log('CopyTodoList をレンダリング: todos.length =', todos.length)

  function handleAdd() {
    const newTodo: Todo = { id: crypto.randomUUID(), title, done: false }
    const nextTodos = [...todos, newTodo]
    console.log('コピー版: 渡す配列は今の state と同じ？', Object.is(todos, nextTodos))
    setTodos(nextTodos)
    setTitle('')
  }

  function handleToggle(id: string) {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)),
    )
  }

  function handleDelete(id: string) {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  function handleReverse() {
    setTodos(todos.toReversed())
  }

  function handleSortByDone() {
    // 未完了を上に。toSorted は元の配列を変えずに、並べ替えたコピーを返す
    setTodos(todos.toSorted((a, b) => Number(a.done) - Number(b.done)))
  }

  return (
    <section className="box">
      <h2>コピー版</h2>
      <input
        value={title}
        placeholder="やること"
        onChange={(e) => setTitle(e.currentTarget.value)}
      />
      <button type="button" onClick={handleAdd}>
        追加
      </button>
      <p>画面の件数: {todos.length}</p>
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
      <div className="buttons">
        <button type="button" onClick={handleReverse}>
          逆順にする
        </button>
        <button type="button" onClick={handleSortByDone}>
          未完了を上にする
        </button>
      </div>
    </section>
  )
}

export default CopyTodoList
