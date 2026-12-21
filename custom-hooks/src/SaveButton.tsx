import { useOnlineStatus } from './useOnlineStatus.ts'

function SaveButton() {
  const isOnline = useOnlineStatus()

  function handleSave() {
    console.log('保存しました')
  }

  return (
    <button type="button" disabled={!isOnline} onClick={handleSave}>
      {isOnline ? '保存' : '再接続を待っています'}
    </button>
  )
}

export default SaveButton
