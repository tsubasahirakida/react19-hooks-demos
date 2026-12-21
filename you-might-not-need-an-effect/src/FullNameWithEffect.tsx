import { useEffect, useState } from 'react'

// わざと Effect で書いた例：計算できる値を state に入れて、Effect で更新している
function FullNameWithEffect() {
  const [lastName, setLastName] = useState('山田')
  const [firstName, setFirstName] = useState('太郎')

  const [fullName, setFullName] = useState('')
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- デモのためにわざと違反している
    setFullName(`${lastName} ${firstName}`)
  }, [lastName, firstName])

  return (
    <div className="box">
      <h3>Effect 版</h3>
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

export default FullNameWithEffect
