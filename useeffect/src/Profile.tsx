import { useEffect, useState } from 'react'
import { fetchUser } from './api.ts'
import type { User } from './api.ts'
import { log } from './log.ts'

type ProfileProps = {
  userId: number
}

function Profile({ userId }: ProfileProps) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    let ignore = false
    log(`Profile: id=${userId} の取得を開始`)
    fetchUser(userId).then((result) => {
      if (ignore) {
        log(`Profile: id=${result.id} の結果は古いので捨てる`)
        return
      }
      log(`Profile: id=${result.id} の結果を表示`)
      setUser(result)
    })
    return () => {
      ignore = true
    }
  }, [userId])

  return (
    <div className="box">
      <h3>ignore あり</h3>
      <p className="big">{user ? user.name : '-'}</p>
      <p>
        選んだ id: {userId} / 表示している id: {user ? user.id : '-'}
      </p>
    </div>
  )
}

export default Profile
