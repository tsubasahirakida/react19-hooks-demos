// サーバの API の代わり。1.5秒待ってから、保存したメッセージを返す
export type Message = {
  id: string
  text: string
  sending?: boolean
}

export function saveMessage(text: string, shouldFail: boolean): Promise<Message> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('サーバが 500 を返しました'))
        return
      }
      resolve({ id: crypto.randomUUID(), text })
    }, 1500)
  })
}
