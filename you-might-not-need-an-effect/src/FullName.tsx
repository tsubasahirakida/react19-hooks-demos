import { useState } from 'react'

function FullName() {
  const [lastName, setLastName] = useState('山田')
  const [firstName, setFirstName] = useState('太郎')

  // レンダリング中に計算する
  const fullName = `${lastName} ${firstName}`

  return (
    <div className="box">
      <h3>Effect なし版</h3>
      <label>
        姓 <input value={lastName} onChange={(e) => setLastName(e.currentTarget.value)} />
      </label>
      <label>
        名 <input value={firstName} onChange={(e) => setFirstName(e.currentTarget.value)} />
      </label>
      <p>フルネーム: {fullName}</p>
    </div>
  )
}

export default FullName
