import { useActionState, useOptimistic } from 'react'
import { saveMessage } from './api.ts'
import type { Message } from './api.ts'
import { log } from './log.ts'
import SubmitButton from './SubmitButton.tsx'

type FormState = {
  messages: Message[]
  error: string | null
  draft: string
}

const initialState: FormState = { messages: [], error: null, draft: '' }

function MessageBoard() {
  const [state, formAction, isPending] = useActionState(sendMessage, initialState)
  const [optimisticMessages, addOptimisticMessage] = useOptimistic(
    state.messages,
    (current: Message[], text: string) => [
      ...current,
      { id: 'sending', text, sending: true },
    ],
  )

  console.log('MessageBoard をレンダリング: isPending =', isPending)

  async function sendMessage(
    prevState: FormState,
    formData: FormData,
  ): Promise<FormState> {
    const text = String(formData.get('text') ?? '').trim()
    const shouldFail = formData.get('fail') === 'on'

    if (text === '') {
      return { ...prevState, error: 'メッセージを入力してください', draft: '' }
    }

    // 返事を待たずに、送信中のメッセージとして一覧に出す
    addOptimisticMessage(text)
    log(`送信を開始:「${text}」`)

    try {
      const saved = await saveMessage(text, shouldFail)
      log(`送信に成功:「${text}」`)
      return { messages: [...prevState.messages, saved], error: null, draft: '' }
    } catch (error) {
      log(`送信に失敗:「${text}」`)
      const reason = error instanceof Error ? error.message : '不明なエラー'
      // 入力した文字を draft に残し、defaultValue に渡して消えないようにする
      return { ...prevState, error: `送信できませんでした（${reason}）`, draft: text }
    }
  }

  return (
    <section className="box">
      <h2>メッセージ</h2>
      <ul className="messages">
        {optimisticMessages.map((message) => (
          <li key={message.id} className={message.sending ? 'sending' : undefined}>
            {message.text}
            {message.sending && '（送信中）'}
          </li>
        ))}
      </ul>
      {state.error !== null && <p className="error">{state.error}</p>}
      <form action={formAction}>
        <input
          name="text"
          defaultValue={state.draft}
          placeholder="メッセージ"
        />
        <label>
          <input type="checkbox" name="fail" />
          失敗させる
        </label>
        <SubmitButton />
      </form>
      <p>
        useActionState の isPending: <code>{String(isPending)}</code>
      </p>
    </section>
  )
}

export default MessageBoard
