import type { Contact } from './contacts.ts'

type ContactListProps = {
  contacts: Contact[]
  selectedId: number
  onSelect: (id: number) => void
}

function ContactList({ contacts, selectedId, onSelect }: ContactListProps) {
  return (
    <ul className="contacts">
      {contacts.map((contact) => (
        <li key={contact.id}>
          <button
            type="button"
            className={contact.id === selectedId ? 'selected' : undefined}
            onClick={() => onSelect(contact.id)}
          >
            {contact.name}
          </button>
        </li>
      ))}
    </ul>
  )
}

export default ContactList
