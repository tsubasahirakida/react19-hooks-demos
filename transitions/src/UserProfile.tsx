import { use } from 'react'
import { getUser } from './userCache.ts'

type UserProfileProps = {
  userId: number
}

function UserProfile({ userId }: UserProfileProps) {
  const user = use(getUser(userId))

  return (
    <div className="box">
      <p className="big">{user.name}</p>
      <p>
        選んだ id: {userId} / 表示している id: {user.id}
      </p>
    </div>
  )
}

export default UserProfile
