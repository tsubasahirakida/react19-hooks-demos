import { useEffect, useEffectEvent, useState } from 'react'
import { createConnection, showNotification } from './chat.ts'
import type { Theme } from './chat.ts'

const serverUrl = 'https://localhost:1234'

type ChatRoomProps = {
  roomId: string
  theme: Theme
}

function ChatRoom({ roomId, theme }: ChatRoomProps) {
  const [message, setMessage] = useState('')

  // Effect から呼ぶ「イベント」。中で読む theme は、呼んだときの最新の値になる
  const onConnected = useEffectEvent(() => {
    showNotification(`「${roomId}」に接続しました`, theme)
  })

  useEffect(() => {
    // オブジェクトは Effect の中で作る
    const options = { serverUrl, roomId }
    const connection = createConnection(options)
    connection.on('connected', () => {
      onConnected()
    })
    connection.connect()
    return () => connection.disconnect()
  }, [roomId])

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

export default ChatRoom
