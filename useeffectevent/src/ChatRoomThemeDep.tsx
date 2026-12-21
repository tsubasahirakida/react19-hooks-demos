import { useEffect, useState } from 'react'
import { createConnection, showNotification } from './chat.ts'
import type { Theme } from './chat.ts'

const serverUrl = 'https://localhost:1234'

type ChatRoomProps = {
  roomId: string
  theme: Theme
}

// theme を Effect の中で読んでいるので、theme も依存配列に入る
function ChatRoomThemeDep({ roomId, theme }: ChatRoomProps) {
  const [message, setMessage] = useState('')

  useEffect(() => {
    const connection = createConnection({ serverUrl, roomId })
    connection.on('connected', () => {
      showNotification(`「${roomId}」に接続しました`, theme)
    })
    connection.connect()
    return () => connection.disconnect()
  }, [roomId, theme])

  return (
    <div className={`box chat-${theme}`}>
      <h3>「{roomId}」ルーム</h3>
      <input
        value={message}
        placeholder="メッセージ"
        onChange={(e) => setMessage(e.currentTarget.value)}
      />
    </div>
  )
}

export default ChatRoomThemeDep
