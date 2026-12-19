import { useState } from 'react'
import Card from './Card.tsx'
import Profile from './Profile.tsx'
import { users } from './users.ts'

function App() {
  // <number | undefined> は state の型を指定する書き方（第4章で見る）
  const [avatarSize, setAvatarSize] = useState<number | undefined>(undefined)

  return (
    <main>
      <h1>第3章 コンポーネントと props</h1>
      <p>
        ボタンを押すと、App が Profile に渡す avatarSize が変わり、Profile
        はそれを Avatar の size に渡します。
      </p>
      <div className="buttons">
        <button type="button" onClick={() => setAvatarSize(undefined)}>
          渡さない
        </button>
        <button type="button" onClick={() => setAvatarSize(32)}>
          32
        </button>
        <button type="button" onClick={() => setAvatarSize(96)}>
          96
        </button>
      </div>
      <p>
        App が渡す avatarSize: <code>{String(avatarSize)}</code>
      </p>

      <div className="profiles">
        {users.map((user) => (
          <Profile key={user.id} user={user} avatarSize={avatarSize} />
        ))}
      </div>

      <Card title="Card は中身を知らない">
        <p>
          Profile と同じ Card に、ここでは文章だけを children として渡しています。
        </p>
      </Card>
    </main>
  )
}

export default App
