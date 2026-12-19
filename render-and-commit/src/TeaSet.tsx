let guest = 0

// わざと純粋でなく書いた例：レンダー中に、関数の外の変数を書き換えている
function ImpureCup() {
  // eslint-disable-next-line react-hooks/globals -- デモのためにわざと違反している
  guest = guest + 1
  return <li>{guest} 人目のお客さんのカップ</li>
}

type CupProps = {
  guest: number
}

// 純粋な例：同じ props なら、何回呼んでも同じ JSX を返す
function Cup({ guest }: CupProps) {
  return <li>{guest} 人目のお客さんのカップ</li>
}

function TeaSet() {
  return (
    <section className="box">
      <h2>StrictMode と純粋性</h2>
      <div className="columns">
        <div>
          <h3>ImpureCup</h3>
          <ul>
            <ImpureCup />
            <ImpureCup />
            <ImpureCup />
          </ul>
        </div>
        <div>
          <h3>Cup</h3>
          <ul>
            <Cup guest={1} />
            <Cup guest={2} />
            <Cup guest={3} />
          </ul>
        </div>
      </div>
    </section>
  )
}

export default TeaSet
