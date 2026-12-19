// React とは関係のない、デモ用の仕組み。
// MutationObserver で DOM のテキストの書き換えと要素の追加・削除を見張り、
// 変わった場所を黄色く光らせる。光るのは、コミットで DOM が書き換わった場所だけ。

function flash(element: Element) {
  element.animate(
    [{ backgroundColor: 'rgba(255, 215, 0, 0.8)' }, { backgroundColor: 'transparent' }],
    { duration: 800 },
  )
}

export function highlightDomChanges(target: HTMLElement) {
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === 'characterData') {
        // テキストが書き換わったら、そのテキストを含む要素を光らせる
        const parent = mutation.target.parentElement
        if (parent) flash(parent)
      } else if (mutation.target instanceof Element) {
        // 子の要素やテキストが追加・削除されたら、その親の要素を光らせる
        flash(mutation.target)
      }
    }
  })

  observer.observe(target, {
    subtree: true,
    childList: true,
    characterData: true,
  })
}
