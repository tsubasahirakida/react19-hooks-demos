import { useState } from 'react'
import CommentForm from './CommentForm.tsx'
import CommentFormWithEffect from './CommentFormWithEffect.tsx'
import RenderCounter from './RenderCounter.tsx'

function KeyResetSection() {
  const [userId, setUserId] = useState(1)

  return (
    <section>
      <h2>場面3：props が変わったら state をリセットする</h2>
      <label>
        ユーザー:{' '}
        <select value={userId} onChange={(e) => setUserId(Number(e.currentTarget.value))}>
          <option value={1}>id=1</option>
          <option value={2}>id=2</option>
          <option value={3}>id=3</option>
        </select>
      </label>
      <div className="columns">
        <RenderCounter id="場面3 Effect 版">
          <CommentFormWithEffect userId={userId} />
        </RenderCounter>
        <RenderCounter id="場面3 key 版">
          <CommentForm key={userId} userId={userId} />
        </RenderCounter>
      </div>
    </section>
  )
}

export default KeyResetSection
