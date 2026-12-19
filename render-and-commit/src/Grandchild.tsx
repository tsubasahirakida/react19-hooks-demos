function Grandchild() {
  console.log('Grandchild をレンダリング')

  return (
    <section className="box">
      <h4>Grandchild</h4>
      <p>props も state も持たない</p>
      <input placeholder="ここに入力した文字は消えない" />
    </section>
  )
}

export default Grandchild
