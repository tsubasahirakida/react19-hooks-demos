import { useState } from 'react'
import { useTodosDispatch } from './TodosContext.ts'

function AddTodo() {
  const [title, setTitle] = useState('')
  const dispatch = useTodosDispatch()

  function handleAdd() {
    if (title === '') return
    dispatch({ type: 'added', id: crypto.randomUUID(), title })
    setTitle('')
  }

  return (
    <div>
      <input
        value={title}
        placeholder="やること"
        onChange={(e) => setTitle(e.currentTarget.value)}
      />
      <button type="button" onClick={handleAdd}>
        追加
      </button>
    </div>
  )
}

export default AddTodo
