import { useLocalStorage } from './useLocalStorage.ts'

type Props = {
  label: string
}

function NameField({ label }: Props) {
  const [name, setName] = useLocalStorage('demo-name', '')

  console.log(`NameField（${label}）をレンダリング: name =`, name)

  return (
    <label className="field">
      {label}
      <input
        value={name}
        placeholder="名前"
        onChange={(e) => setName(e.currentTarget.value)}
      />
      <span>
        こんにちは、<code>{name === '' ? '（未入力）' : name}</code>
      </span>
    </label>
  )
}

export default NameField
