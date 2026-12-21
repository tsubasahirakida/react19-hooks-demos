import { Fragment, useRef } from 'react'
import type { FragmentInstance } from 'react'
// FragmentInstance の focus などの型は、react-dom の型定義が足している
import type {} from 'react-dom'
import ClearableInput from './ClearableInput.tsx'
import type { ClearableInputHandle } from './ClearableInput.tsx'
import TextField from './TextField.tsx'

function FocusForm() {
  const searchRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const memoRef = useRef<ClearableInputHandle>(null)
  const groupRef = useRef<FragmentInstance>(null)

  return (
    <section className="box">
      <h2>DOM にフォーカスする</h2>

      <input ref={searchRef} placeholder="検索" />
      <button type="button" onClick={() => searchRef.current?.focus()}>
        検索欄にフォーカス
      </button>

      <TextField label="メール" ref={emailRef} />
      <button type="button" onClick={() => emailRef.current?.focus()}>
        メール欄にフォーカス
      </button>

      <ClearableInput label="メモ" ref={memoRef} />
      <button type="button" onClick={() => memoRef.current?.clear()}>
        メモを消してフォーカス
      </button>

      <h3>Fragment の ref</h3>
      <Fragment ref={groupRef}>
        <TextField label="姓" />
        <TextField label="名" />
      </Fragment>
      <button type="button" onClick={() => groupRef.current?.focus()}>
        最初の欄にフォーカス
      </button>
      <button type="button" onClick={() => groupRef.current?.focusLast()}>
        最後の欄にフォーカス
      </button>
    </section>
  )
}

export default FocusForm
