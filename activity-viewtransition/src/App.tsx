import PageSwitcher from './PageSwitcher.tsx'
import TabsDemo from './TabsDemo.tsx'

function App() {
  return (
    <main>
      <h1>第19章 Activity と ViewTransition</h1>
      <p>
        モード: <code>{import.meta.env.MODE}</code>
      </p>

      <section>
        <h2>1. Activity：隠しても state が残る</h2>
        <TabsDemo />
      </section>

      <section>
        <h2>2. ViewTransition：切り替えにアニメーションを付ける</h2>
        <PageSwitcher />
      </section>
    </main>
  )
}

export default App
