import { useEffect } from 'react'
import { createConnection } from './chat.ts'

const serverUrl = 'https://localhost:1234'

type ChatRoomProps = {
  roomId: string
}

function ChatRoom({ roomId }: ChatRoomProps) {
  useEffect(() => {
    const connection = createConnection(serverUrl, roomId)
    connection.connect()
    return () => {
      connection.disconnect()
    }
  }, [roomId])

  return <h3>「{roomId}」ルームへようこそ</h3>
}

export default ChatRoom
