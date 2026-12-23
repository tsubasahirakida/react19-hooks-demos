import { Suspense, lazy, useState } from 'react'
import { ErrorBoundary, getErrorMessage } from 'react-error-boundary'
import UncachedProfile from './UncachedProfile.tsx'
import UserProfile from './UserProfile.tsx'
import { users } from './api.ts'
import { clearUser } from './userCache.ts'

// コードを分けて読み込む。デモ用に、読み込みの前に1秒待つ
const HelpPanel = lazy(async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return import('./HelpPanel.tsx')
})

function App() {
  const [userId, setUserId] = useState(1)
  const [showHelp, setShowHelp] = useState(false)
  const [showUncached, setShowUncached] = useState(false)

  return (
    <main>
      <h1>第17章 Suspense と use</h1>
      <p>
        モード: <code>{import.meta.env.MODE}</code>
      </p>

      <section>
        <h2>1. use で擬似 API を読む</h2>
        <label>
          ユーザー:{' '}
          <select
            value={userId}
            onChange={(e) => setUserId(Number(e.currentTarget.value))}
          >
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}（{user.delay / 1000} 秒かかる）
              </option>
            ))}
          </select>
        </label>
        <ErrorBoundary
          resetKeys={[userId]}
          fallbackRender={({ error, resetErrorBoundary }) => (
            <div className="box" role="alert">
              <p>エラー: {getErrorMessage(error)}</p>
              <button
                type="button"
                onClick={() => {
                  clearUser(userId)
                  resetErrorBoundary()
                }}
              >
                もう一度試す
              </button>
            </div>
          )}
        >
          <Suspense fallback={<p className="box">読み込み中…</p>}>
            <UserProfile userId={userId} />
          </Suspense>
        </ErrorBoundary>
      </section>

      <section>
        <h2>2. lazy でコードをあとから読み込む</h2>
        <label>
          <input
            type="checkbox"
            checked={showHelp}
            onChange={(e) => setShowHelp(e.currentTarget.checked)}
          />
          ヘルプを表示する
        </label>
        {showHelp && (
          <Suspense fallback={<p className="box">ヘルプを読み込み中…</p>}>
            <HelpPanel />
          </Suspense>
        )}
      </section>

      <section>
        <h2>3. よくない例：Promise をレンダー中に作る</h2>
        <label>
          <input
            type="checkbox"
            checked={showUncached}
            onChange={(e) => setShowUncached(e.currentTarget.checked)}
          />
          キャッシュしない版を表示する
        </label>
        {showUncached && (
          <Suspense fallback={<p className="box">読み込み中…</p>}>
            <UncachedProfile userId={2} />
          </Suspense>
        )}
      </section>
    </main>
  )
}

export default App
