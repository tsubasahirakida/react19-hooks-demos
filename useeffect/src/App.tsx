import { useState } from 'react'
import ChatRoom from './ChatRoom.tsx'
import LeakyTimer from './LeakyTimer.tsx'
import Profile from './Profile.tsx'
import ProfileWithoutIgnore from './ProfileWithoutIgnore.tsx'
import Timer from './Timer.tsx'
import { users } from './api.ts'

function App() {
  const [showTimers, setShowTimers] = useState(false)
  const [showChat, setShowChat] = useState(false)
  const [roomId, setRoomId] = useState('general')
  const [userId, setUserId] = useState(1)

  return (
    <main>
      <h1>第11章 useEffect</h1>
      <p>
        モード: <code>{import.meta.env.MODE}</code>
      </p>

      <section>
        <h2>1. タイマー：クリーンアップのあり・なし</h2>
        <label>
          <input
            type="checkbox"
            checked={showTimers}
            onChange={(e) => setShowTimers(e.currentTarget.checked)}
          />
          タイマーを表示する
        </label>
        {showTimers && (
          <div className="columns">
            <Timer />
            <LeakyTimer />
          </div>
        )}
      </section>

      <section>
        <h2>2. チャットへの接続と切断</h2>
        <label>
          <input
            type="checkbox"
            checked={showChat}
            onChange={(e) => setShowChat(e.currentTarget.checked)}
          />
          ChatRoom を表示する
        </label>
        <label>
          ルーム:{' '}
          <select value={roomId} onChange={(e) => setRoomId(e.currentTarget.value)}>
            <option value="general">general</option>
            <option value="travel">travel</option>
            <option value="music">music</option>
          </select>
        </label>
        {showChat && <ChatRoom roomId={roomId} />}
      </section>

      <section>
        <h2>3. データの取得と競合状態</h2>
        <label>
          ユーザー:{' '}
          <select
            value={userId}
            onChange={(e) => setUserId(Number(e.currentTarget.value))}
          >
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}（{user.delay / 1000} 秒かかる）
              </option>
            ))}
          </select>
        </label>
        <div className="columns">
          <Profile userId={userId} />
          <ProfileWithoutIgnore userId={userId} />
        </div>
      </section>
    </main>
  )
}

export default App
