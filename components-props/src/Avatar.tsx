type AvatarProps = {
  name: string
  color: string
  size?: number
}

function Avatar({ name, color, size = 48 }: AvatarProps) {
  return (
    <div className="avatar">
      <span
        className="avatar-circle"
        style={{ width: size, height: size, fontSize: size / 2, backgroundColor: color }}
        aria-label={name}
      >
        {name.charAt(0)}
      </span>
      <small>
        Avatar の size: <code>{size}</code>
      </small>
    </div>
  )
}

export default Avatar
