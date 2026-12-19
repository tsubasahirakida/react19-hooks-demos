import Grandchild from './Grandchild.tsx'

type Props = {
  count: number
}

function Child({ count }: Props) {
  console.log('Child をレンダリング: count =', count)

  return (
    <section className="box">
      <h3>Child</h3>
      <p>count は {count >= 3 ? '3 以上' : '3 未満'}</p>
      <Grandchild />
    </section>
  )
}

export default Child
