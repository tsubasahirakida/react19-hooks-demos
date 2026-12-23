import { useFormStatus } from 'react-dom'

function SubmitButton() {
  // 親の <form> が送信中かどうかと、送信中のデータを読む
  const { pending, data } = useFormStatus()

  console.log('SubmitButton をレンダリング: pending =', pending)

  return (
    <button type="submit" disabled={pending}>
      {pending ? `「${String(data.get('text'))}」を送信中…` : '送信'}
    </button>
  )
}

export default SubmitButton
