import { useEffect, useState } from 'react'
import { fetchUser } from './api.ts'
import type { User } from './api.ts'
import { log } from './log.ts'

type ProfileProps = {
  userId: number
}

// わざとクリーンアップを書いていない例：遅れて返った古い結果でも表示してしまう
function ProfileWithoutIgnore({ userId }: ProfileProps) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    fetchUser(userId).then((result) => {
      log(`ProfileWithoutIgnore: id=${result.id} の結果を表示`)
      setUser(result)
    })
  }, [userId])

  return (
    <div className="box">
      <h3>ignore なし</h3>
      <p className="big">{user ? user.name : '-'}</p>
      <p>
        選んだ id: {userId} / 表示している id: {user ? user.id : '-'}
      </p>
    </div>
  )
}

export default ProfileWithoutIgnore
