import { useState } from 'react'

type AddTodoProps = {
  onAdd: (title: string) => void
}

function AddTodo({ onAdd }: AddTodoProps) {
  const [title, setTitle] = useState('')

  function handleClick() {
    onAdd(title)
    setTitle('')
  }

  return (
    <div>
      <input
        value={title}
        placeholder="やること"
        onChange={(e) => setTitle(e.currentTarget.value)}
      />
      <button type="button" onClick={handleClick} disabled={title === ''}>
        追加
      </button>
    </div>
  )
}

export default AddTodo
