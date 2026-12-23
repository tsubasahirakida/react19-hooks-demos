import { Activity, useState } from 'react'
import Panel from './Panel.tsx'

type Tab = 'a' | 'b'

function TabsDemo() {
  const [tab, setTab] = useState<Tab>('a')
  const [useActivity, setUseActivity] = useState(true)

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={useActivity}
          onChange={(e) => setUseActivity(e.currentTarget.checked)}
        />
        {'<Activity>'} で隠す（オフなら条件分岐で消す）
      </label>
      <div>
        <button type="button" disabled={tab === 'a'} onClick={() => setTab('a')}>
          パネルA
        </button>
        <button type="button" disabled={tab === 'b'} onClick={() => setTab('b')}>
          パネルB
        </button>
      </div>
      {useActivity ? (
        <>
          <Activity mode={tab === 'a' ? 'visible' : 'hidden'}>
            <Panel name="パネルA" />
          </Activity>
          <Activity mode={tab === 'b' ? 'visible' : 'hidden'}>
            <Panel name="パネルB" />
          </Activity>
        </>
      ) : (
        <>
          {tab === 'a' && <Panel name="パネルA" />}
          {tab === 'b' && <Panel name="パネルB" />}
        </>
      )}
    </div>
  )
}

export default TabsDemo
