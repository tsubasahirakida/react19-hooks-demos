import { useOnlineStatus } from './useOnlineStatus.ts'

function StatusBar() {
  const isOnline = useOnlineStatus()

  return (
    <p className={isOnline ? 'online' : 'offline'}>
      {isOnline ? 'オンライン' : 'オフライン'}
    </p>
  )
}

export default StatusBar
