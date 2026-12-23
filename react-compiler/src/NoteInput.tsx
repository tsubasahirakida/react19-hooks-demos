import { useState } from 'react'

// メモの state を、入力欄の部品の中に置く
function NoteInput() {
  const [note, setNote] = useState('')

  return (
    <label>
      メモ <input value={note} onChange={(e) => setNote(e.currentTarget.value)} />
    </label>
  )
}

export default NoteInput
