import { useState } from 'react'

type CommentFormProps = {
  userId: number
}

// 親が key={userId} を付けて使う。userId が変わると、別のコンポーネントとして作り直される
function CommentForm({ userId }: CommentFormProps) {
  const [comment, setComment] = useState('')

  return (
    <div className="box">
      <h3>key 版</h3>
      <label>
        id={userId} へのコメント{' '}
        <input value={comment} onChange={(e) => setComment(e.currentTarget.value)} />
      </label>
    </div>
  )
}

export default CommentForm
