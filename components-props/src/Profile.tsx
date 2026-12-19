import Avatar from './Avatar.tsx'
import Card from './Card.tsx'
import type { User } from './users.ts'

type ProfileProps = {
  user: User
  avatarSize?: number
}

function Profile({ user, avatarSize }: ProfileProps) {
  return (
    <Card title={user.name}>
      <Avatar name={user.name} color={user.color} size={avatarSize} />
      <p>{user.role}</p>
      <small>
        Profile が受け取った avatarSize: <code>{String(avatarSize)}</code>
      </small>
    </Card>
  )
}

export default Profile
