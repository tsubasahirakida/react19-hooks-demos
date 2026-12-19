import { useState } from 'react'
import type { ChangeEvent, MouseEvent } from 'react'

type Status = 'idle' | 'sending' | 'sent'

function MessageForm() {
  const [text, setText] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [sentText, setSentText] = useState<string | null>(null)

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setText(e.currentTarget.value)
  }

  function handleSend(e: MouseEvent<HTMLButtonElement>) {
    console.log('押されたボタン:', e.currentTarget.textContent)
    setStatus('sending')
    setTimeout(() => {
      // 2秒後に読む text は、ボタンを押したときのレンダリングの値
      setSentText(text)
      setStatus('sent')
    }, 2000)
  }

  return (
    <section>
      <h2>送信フォーム（2秒かかる）</h2>
      <input value={text} onChange={handleChange} placeholder="メッセージ" />
      <button
        type="button"
        onClick={handleSend}
        disabled={status === 'sending'}
      >
        送信
      </button>
      <p>状態: {status}</p>
      {sentText !== null && <p>送信した内容: {sentText}</p>}
    </section>
  )
}

export default MessageForm
