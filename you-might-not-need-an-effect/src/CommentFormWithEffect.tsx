import { useEffect, useState } from 'react'

type CommentFormProps = {
  userId: number
}

// わざと Effect で書いた例：userId が変わったら、Effect でコメントを空にしている
function CommentFormWithEffect({ userId }: CommentFormProps) {
  const [comment, setComment] = useState('')

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- デモのためにわざと違反している
    setComment('')
  }, [userId])

  return (
    <div className="box">
      <h3>Effect 版</h3>
      <label>
        id={userId} へのコメント{' '}
        <input value={comment} onChange={(e) => setComment(e.currentTarget.value)} />
      </label>
    </div>
  )
}

export default CommentFormWithEffect
