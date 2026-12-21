import NameField from './NameField.tsx'
import SaveButton from './SaveButton.tsx'
import StatusBar from './StatusBar.tsx'

function App() {
  return (
    <main>
      <h1>第14章 カスタムフック</h1>

      <section className="box">
        <h2>同じ key の useLocalStorage を2か所で使う</h2>
        <p>
          A に入力しても B は変わりません。ページを再読み込みすると、最後に入力した名前が両方に出ます。
        </p>
        <NameField label="A" />
        <NameField label="B" />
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
