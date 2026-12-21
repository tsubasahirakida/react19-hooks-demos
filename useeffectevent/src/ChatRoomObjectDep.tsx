import { useEffect, useEffectEvent, useState } from 'react'
import { createConnection, showNotification } from './chat.ts'
import type { Theme } from './chat.ts'

const serverUrl = 'https://localhost:1234'

type ChatRoomProps = {
  roomId: string
  theme: Theme
}

// わざと、レンダリングのたびに作るオブジェクトを依存配列に入れた例
function ChatRoomObjectDep({ roomId, theme }: ChatRoomProps) {
  const [message, setMessage] = useState('')

  const onConnected = useEffectEvent(() => {
    showNotification(`「${roomId}」に接続しました`, theme)
  })

  // レンダリングのたびに、新しいオブジェクトになる
  // eslint-disable-next-line react-hooks/exhaustive-deps -- デモのためにわざと警告を止めている
  const options = { serverUrl, roomId }

  useEffect(() => {
    const connection = createConnection(options)
    connection.on('connected', () => {
      onConnected()
    })
    connection.connect()
    return () => connection.disconnect()
  }, [options])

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

export default ChatRoomObjectDep
