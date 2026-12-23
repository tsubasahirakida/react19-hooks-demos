import { ViewTransition, addTransitionType, startTransition, useState } from 'react'

const pages = [
  { title: 'はじめに', body: '最初のページです。' },
  { title: '使い方', body: '2番目のページです。' },
  { title: 'おわりに', body: '最後のページです。' },
]

function PageSwitcher() {
  const [index, setIndex] = useState(0)

  function go(nextIndex: number) {
    startTransition(() => {
      // 進むのか戻るのかを、Transition の種類として React に伝える
      addTransitionType(nextIndex > index ? 'next' : 'previous')
      setIndex(nextIndex)
    })
  }

  const page = pages[index]

  return (
    <div>
      <button type="button" disabled={index === 0} onClick={() => go(index - 1)}>
        前へ
      </button>
      <button
        type="button"
        disabled={index === pages.length - 1}
        onClick={() => go(index + 1)}
      >
        次へ
      </button>
      <div className="stage">
        <ViewTransition
          key={index}
          default="none"
          enter={{ next: 'from-right', previous: 'from-left', default: 'none' }}
          exit={{ next: 'to-left', previous: 'to-right', default: 'none' }}
        >
          <div className="box page">
            <p className="big">{page.title}</p>
            <p>{page.body}</p>
          </div>
        </ViewTransition>
      </div>
    </div>
  )
}

export default PageSwitcher
