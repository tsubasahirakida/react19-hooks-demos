import { useId } from 'react'
import { useLocalStorage } from './useLocalStorage.ts'

type Props = {
  label: string
  storageKey: string
}

function NameField({ label, storageKey }: Props) {
  const [name, setName] = useLocalStorage(storageKey, '')
  const hintId = useId()

  console.log(`NameField（${label}）をレンダリング: name =`, name)

  return (
    <div className="field">
      <label>
        {label}
        <input
          value={name}
          placeholder="名前"
          aria-describedby={hintId}
          onChange={(e) => setName(e.currentTarget.value)}
        />
      </label>
      <p id={hintId} className="hint">
        localStorage の <code>{storageKey}</code> に保存します（この説明の id は{' '}
        <code>{hintId}</code>）
      </p>
    </div>
  )
}

export default NameField
