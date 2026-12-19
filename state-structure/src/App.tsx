import { useState } from 'react'
import Chat from './Chat.tsx'
import ContactList from './ContactList.tsx'
import { contacts } from './contacts.ts'

function App() {
  // 選んだ連絡先は、オブジェクトではなく ID で持つ
  const [selectedId, setSelectedId] = useState(contacts[0].id)
  const [useKey, setUseKey] = useState(false)
  const [showChat, setShowChat] = useState(true)

  // ID から計算できるので、state にしない
  const selectedContact = contacts.find((contact) => contact.id === selectedId)!

  return (
    <main>
      <h1>第7章 state をどこに置くか</h1>
      <p>下書きを書いてから、別の連絡先を選んでください。</p>
      <label>
        <input
          type="checkbox"
          checked={useKey}
          onChange={(e) => setUseKey(e.currentTarget.checked)}
        />
        Chat に key=&#123;selectedContact.id&#125; を付ける
      </label>
      <label>
        <input
          type="checkbox"
          checked={showChat}
          onChange={(e) => setShowChat(e.currentTarget.checked)}
        />
        Chat を表示する
      </label>
      <ContactList
        contacts={contacts}
        selectedId={selectedId}
        onSelect={(id) => setSelectedId(id)}
      />
      {showChat &&
        (useKey ? (
          <Chat key={selectedContact.id} contact={selectedContact} />
        ) : (
          <Chat contact={selectedContact} />
        ))}
    </main>
  )
}

export default App
