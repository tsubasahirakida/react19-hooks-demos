import CopyTodoList from './CopyTodoList.tsx'
import ProfileForm from './ProfileForm.tsx'
import PushTodoList from './PushTodoList.tsx'

function App() {
  return (
    <main>
      <h1>第6章 オブジェクトと配列の state</h1>
      <p>
        左右のリストで「追加」を押し比べてください。コンソールには、set
        に渡した配列が前と同じかどうかが出ます。
      </p>
      <div className="columns">
        <PushTodoList />
        <CopyTodoList />
      </div>
      <ProfileForm />
    </main>
  )
}

export default App
