import { useState } from 'react'
import DeferredFilter from './DeferredFilter.tsx'
import PlainFilter from './PlainFilter.tsx'
import TransitionFilter from './TransitionFilter.tsx'
import UserSwitcher from './UserSwitcher.tsx'

type Mode = 'plain' | 'transition' | 'deferred'

const modes: { value: Mode; label: string }[] = [
  { value: 'plain', label: 'そのまま' },
  { value: 'transition', label: 'useTransition' },
  { value: 'deferred', label: 'useDeferredValue' },
]

function App() {
  const [mode, setMode] = useState<Mode>('plain')

  return (
    <main>
      <h1>第18章 useTransition と useDeferredValue</h1>
      <p>
        モード: <code>{import.meta.env.MODE}</code>
      </p>

      <section>
        <h2>1. 重いフィルタを3通りで比べる</h2>
        {modes.map((m) => (
          <label key={m.value}>
            <input
              type="radio"
              name="mode"
              checked={mode === m.value}
              onChange={() => setMode(m.value)}
            />
            {m.label}
          </label>
        ))}
        {mode === 'plain' && <PlainFilter />}
        {mode === 'transition' && <TransitionFilter />}
        {mode === 'deferred' && <DeferredFilter />}
      </section>

      <section>
        <h2>2. Suspense と組み合わせる</h2>
        <UserSwitcher />
      </section>
    </main>
  )
}

export default App
