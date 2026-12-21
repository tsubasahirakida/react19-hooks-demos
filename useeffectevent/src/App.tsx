import { useState } from 'react'
import ChatRoom from './ChatRoom.tsx'
import ChatRoomObjectDep from './ChatRoomObjectDep.tsx'
import ChatRoomThemeDep from './ChatRoomThemeDep.tsx'
import TooltipButton from './TooltipButton.tsx'
import TooltipWithEffect from './TooltipWithEffect.tsx'
import TooltipWithLayoutEffect from './TooltipWithLayoutEffect.tsx'
import type { Theme } from './chat.ts'

type Version = 'theme-dep' | 'object-dep' | 'effect-event'

function App() {
  const [version, setVersion] = useState<Version>('theme-dep')
  const [roomId, setRoomId] = useState('general')
  const [theme, setTheme] = useState<Theme>('light')

  return (
    <main>
      <h1>第13章 useEffectEvent と useLayoutEffect</h1>

      <section>
        <h2>1. いつ再接続されるか</h2>
        <div>
          <label>
            <input
              type="radio"
              checked={version === 'theme-dep'}
              onChange={() => setVersion('theme-dep')}
            />
            theme を依存配列に入れる
          </label>
          <label>
            <input
              type="radio"
              checked={version === 'object-dep'}
              onChange={() => setVersion('object-dep')}
            />
            オブジェクトを依存配列に入れる
          </label>
          <label>
            <input
              type="radio"
              checked={version === 'effect-event'}
              onChange={() => setVersion('effect-event')}
            />
            useEffectEvent ＋ Effect の中でオブジェクトを作る
          </label>
        </div>
        <label>
          ルーム:{' '}
          <select value={roomId} onChange={(e) => setRoomId(e.currentTarget.value)}>
            <option value="general">general</option>
            <option value="travel">travel</option>
            <option value="music">music</option>
          </select>
        </label>
        <label>
          <input
            type="checkbox"
            checked={theme === 'dark'}
            onChange={(e) => setTheme(e.currentTarget.checked ? 'dark' : 'light')}
          />
          ダークテーマ
        </label>
        {version === 'theme-dep' && <ChatRoomThemeDep roomId={roomId} theme={theme} />}
        {version === 'object-dep' && <ChatRoomObjectDep roomId={roomId} theme={theme} />}
        {version === 'effect-event' && <ChatRoom roomId={roomId} theme={theme} />}
      </section>

      <section>
        <h2>2. ツールチップの位置を測る</h2>
        <p>ボタンにポインタを乗せると、ボタンの上にツールチップが出ます。</p>
        <div className="tooltip-buttons">
          <TooltipButton
            label="useEffect 版"
            tooltipText="useEffect で高さを測ったツールチップ"
            Tooltip={TooltipWithEffect}
          />
          <TooltipButton
            label="useLayoutEffect 版"
            tooltipText="useLayoutEffect で高さを測ったツールチップ"
            Tooltip={TooltipWithLayoutEffect}
          />
        </div>
      </section>
    </main>
  )
}

export default App
