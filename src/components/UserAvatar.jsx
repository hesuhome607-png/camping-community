import Avatar from '@mui/material/Avatar'

// 아바타 사진이 없으면 닉네임 첫 글자 + 숲 초록 원형(planning.md 프로필)
function UserAvatar({ user, size = 40, src, sx }) {
  const name = user?.nickname ?? '?'
  return (
    <Avatar
      src={src ?? user?.avatarUrl}
      alt={src || user?.avatarUrl ? `${name} 프로필 사진` : undefined}
      sx={{
        width: size,
        height: size,
        fontSize: size * 0.42,
        fontWeight: 700,
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        ...sx,
      }}
    >
      {name.charAt(0)}
    </Avatar>
  )
}

export default UserAvatar
