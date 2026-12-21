import { log } from './log.ts'

// チャットサーバへの接続の代わり。実際には通信せず、ログを出すだけ
// connect() から 0.3 秒後に、on('connected', ...) で登録した関数を呼ぶ
export type ConnectionOptions = {
  serverUrl: string
  roomId: string
}

export type Connection = {
  connect: () => void
  disconnect: () => void
  on: (event: 'connected', callback: () => void) => void
}

export function createConnection({ serverUrl, roomId }: ConnectionOptions): Connection {
  let onConnected: (() => void) | null = null
  let timeoutId: ReturnType<typeof setTimeout> | undefined

  return {
    connect() {
      log(`接続: ${serverUrl} の「${roomId}」`)
      timeoutId = setTimeout(() => onConnected?.(), 300)
    },
    disconnect() {
      clearTimeout(timeoutId)
      log(`切断: ${serverUrl} の「${roomId}」`)
    },
    on(event, callback) {
      if (event === 'connected') {
        onConnected = callback
      }
    },
  }
}

export type Theme = 'light' | 'dark'

export function showNotification(message: string, theme: Theme) {
  log(`通知（${theme === 'dark' ? 'ダーク' : 'ライト'}）: ${message}`)
}
