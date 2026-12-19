import { useState } from 'react'
import type { Contact } from './contacts.ts'

type ChatProps = {
  contact: Contact
}

function Chat({ contact }: ChatProps) {
  const [draft, setDraft] = useState('')

  console.log('Chat をレンダリング: 送信先 =', contact.name, '/ draft =', draft)

  function handleSend() {
    console.log(`${contact.name}さんに送信:`, draft)
    setDraft('')
  }

  return (
    <section className="box">
      <textarea
        value={draft}
        placeholder={`${contact.name}さんへのメッセージ`}
        onChange={(e) => setDraft(e.currentTarget.value)}
      />
      {/* 文字数は draft から計算できるので、state にしない */}
      <p>下書き: {draft.length} 文字</p>
      <button type="button" onClick={handleSend}>
        {contact.name}さんに送信
      </button>
    </section>
  )
}

export default Chat
