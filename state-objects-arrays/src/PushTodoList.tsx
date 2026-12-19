import { useState } from 'react'
import { createInitialTodos } from './todos.ts'
import type { Todo } from './todos.ts'

// わざと state を書き換えた例：push してから同じ配列を set する
function PushTodoList() {
  const [todos, setTodos] = useState(createInitialTodos)
  const [title, setTitle] = useState('')

  console.log('PushTodoList をレンダリング: todos.length =', todos.length)

  function handleAdd() {
    const newTodo: Todo = { id: crypto.randomUUID(), title, done: false }
    // 今の state の配列そのものに足している
    todos.push(newTodo)
    const nextTodos = todos
    console.log('push 版: 渡す配列は今の state と同じ？', Object.is(todos, nextTodos))
    setTodos(nextTodos)
  }

  return (
    <section className="box">
      <h2>push 版</h2>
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
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </section>
  )
}

export default PushTodoList
