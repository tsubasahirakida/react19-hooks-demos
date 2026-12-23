import { Suspense, useState, useTransition } from 'react'
import UserProfile from './UserProfile.tsx'
import { users } from './api.ts'

function UserSwitcher() {
  const [userId, setUserId] = useState(1)
  const [withTransition, setWithTransition] = useState(true)
  const [isPending, startTransition] = useTransition()

  function selectUser(nextId: number) {
    if (withTransition) {
      startTransition(() => {
        setUserId(nextId)
      })
    } else {
      setUserId(nextId)
    }
  }

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={withTransition}
          onChange={(e) => setWithTransition(e.currentTarget.checked)}
        />
        startTransition を使う
      </label>
      <div>
        {users.map((user) => (
          <button
            key={user.id}
            type="button"
            disabled={user.id === userId}
            onClick={() => selectUser(user.id)}
          >
            {user.name}
          </button>
        ))}
        {isPending && <span> 切り替え中…</span>}
      </div>
      <div style={{ opacity: isPending ? 0.5 : 1 }}>
        <Suspense fallback={<p className="box">読み込み中…</p>}>
          <UserProfile userId={userId} />
        </Suspense>
      </div>
    </div>
  )
}

export default UserSwitcher
