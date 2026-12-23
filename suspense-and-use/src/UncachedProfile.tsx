import { use } from 'react'
import { fetchUser } from './api.ts'

type UncachedProfileProps = {
  userId: number
}

// よくない例：レンダリングのたびに新しい Promise を作っている
function UncachedProfile({ userId }: UncachedProfileProps) {
  const user = use(fetchUser(userId))

  return (
    <div className="box">
      <p className="big">{user.name}</p>
    </div>
  )
}

export default UncachedProfile
