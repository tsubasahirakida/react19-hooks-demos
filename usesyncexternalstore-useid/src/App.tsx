import { useState } from 'react'
import NameField from './NameField.tsx'
import SaveButton from './SaveButton.tsx'
import StatusBar from './StatusBar.tsx'

function App() {
  const [storageKey, setStorageKey] = useState('demo-name')

  return (
    <main>
      <h1>第21章 useSyncExternalStore と useId</h1>

      <section className="box">
        <h2>同じ key の useLocalStorage を2か所で使う</h2>
        <p>
          A に入力すると、B も同じ値になります。保存先の key を切り替えると、A と B がその key の値を読み直します。
        </p>
        <label className="field">
          保存先の key
          <select
            value={storageKey}
            onChange={(e) => setStorageKey(e.currentTarget.value)}
          >
            <option value="demo-name">demo-name</option>
            <option value="demo-name-2">demo-name-2</option>
          </select>
        </label>
        <NameField label="A" storageKey={storageKey} />
        <NameField label="B" storageKey={storageKey} />
      </section>

      <section className="box">
        <h2>useOnlineStatus を2か所で使う</h2>
        <p>
          開発者ツールの Network タブで Offline にすると、両方の表示が変わります。
        </p>
        <StatusBar />
        <SaveButton />
      </section>
    </main>
  )
}

export default App
