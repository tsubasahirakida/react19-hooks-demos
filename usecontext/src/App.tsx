import { useState } from 'react'
import AddTodo from './AddTodo.tsx'
import Layout from './Layout.tsx'
import ThemeProvider from './ThemeProvider.tsx'
import TodoList from './TodoList.tsx'
import TodosProvider from './TodosProvider.tsx'

function App() {
  const [count, setCount] = useState(0)

  console.log('App をレンダリング: count =', count)

  return (
    <main>
      <h1>第9章 useContext</h1>
      <p>
        どのコンポーネントがレンダリングされたかは、コンソールで確かめられます（StrictMode
        で2行ずつ出ます）。
      </p>
      <button type="button" onClick={() => setCount(count + 1)}>
        App の state を変える（{count}）
      </button>

      <ThemeProvider>
        <Layout />
      </ThemeProvider>

      <h2>reducer と Context</h2>
      <TodosProvider>
        <AddTodo />
        <TodoList />
      </TodosProvider>
    </main>
  )
}

export default App
