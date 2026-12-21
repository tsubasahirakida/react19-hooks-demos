import { useImperativeHandle, useRef, useState } from 'react'
import type { Ref } from 'react'

// 親に見せるメソッドの型
export type ClearableInputHandle = {
  focus: () => void
  clear: () => void
}

type Props = {
  label: string
  ref?: Ref<ClearableInputHandle>
}

function ClearableInput({ label, ref }: Props) {
  const [text, setText] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  // 親の ref には、input の DOM ではなく、このオブジェクトが入る
  useImperativeHandle(
    ref,
    () => ({
      focus() {
        inputRef.current?.focus()
      },
      clear() {
        setText('')
        inputRef.current?.focus()
      },
    }),
    [],
  )

  return (
    <label className="field">
      {label}
      <input
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.currentTarget.value)}
      />
    </label>
  )
}

export default ClearableInput
