import { useState } from 'react'
import type { ChangeEvent } from 'react'

type Person = {
  name: string
  email: string
  address: {
    city: string
    zip: string
  }
}

const initialPerson: Person = {
  name: '佐藤',
  email: 'sato@example.com',
  address: { city: '東京', zip: '100-0001' },
}

function ProfileForm() {
  const [person, setPerson] = useState(initialPerson)

  // name 属性が name か email の入力欄で使う
  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    setPerson({ ...person, [e.currentTarget.name]: e.currentTarget.value })
  }

  // ネストした address は、address もコピーする
  function handleCityChange(e: ChangeEvent<HTMLInputElement>) {
    setPerson({
      ...person,
      address: { ...person.address, city: e.currentTarget.value },
    })
  }

  return (
    <section className="box">
      <h2>オブジェクトの state</h2>
      <label>
        名前
        <input name="name" value={person.name} onChange={handleChange} />
      </label>
      <label>
        メール
        <input name="email" value={person.email} onChange={handleChange} />
      </label>
      <label>
        市区町村
        <input value={person.address.city} onChange={handleCityChange} />
      </label>
      <pre>{JSON.stringify(person, null, 2)}</pre>
      <p>
        最初のオブジェクトと同じ？ <code>{String(Object.is(person, initialPerson))}</code>
        ／ address は同じ？{' '}
        <code>{String(Object.is(person.address, initialPerson.address))}</code>
      </p>
    </section>
  )
}

export default ProfileForm
