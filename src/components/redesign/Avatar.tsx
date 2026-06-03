interface AvatarProps {
  id?: string
  initials: string
  size?: number
  isYou?: boolean
}

export function Avatar({
  initials,
  size = 30,
  isYou = false,
}: AvatarProps) {
  const className = isYou ? 'avatar you' : 'avatar'
  return (
    <div className={className} style={{ width: size, height: size, fontSize: size * 0.37 }}>
      {initials}
    </div>
  )
}

interface AvatarStackProps {
  ids: Array<{ initials: string; isYou?: boolean }>
  size?: number
}

export function AvatarStack({ ids, size = 26 }: AvatarStackProps) {
  return (
    <div style={{ display: 'flex' }}>
      {ids.map((id, i) => (
        <div
          key={i}
          style={{ marginLeft: i === 0 ? 0 : -8, zIndex: ids.length - i }}
        >
          <Avatar initials={id.initials} size={size} isYou={id.isYou} />
        </div>
      ))}
    </div>
  )
}