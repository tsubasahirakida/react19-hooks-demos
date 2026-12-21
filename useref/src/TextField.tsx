import type { Ref } from 'react'

type Props = {
  label: string
  ref?: Ref<HTMLInputElement>
}

// 受け取った ref を、そのまま中の input に付ける
function TextField({ label, ref }: Props) {
  return (
    <label className="field">
      {label}
      <input ref={ref} />
    </label>
  )
}

export default TextField
