import { log } from './log.ts'

// チャットサーバへの接続の代わり。実際には通信せず、ログを出すだけ
export type Connection = {
  connect: () => void
  disconnect: () => void
}

export function createConnection(serverUrl: string, roomId: string): Connection {
  return {
    connect() {
      log(`接続: ${serverUrl} の「${roomId}」`)
    },
    disconnect() {
      log(`切断: ${serverUrl} の「${roomId}」`)
    },
  }
}
