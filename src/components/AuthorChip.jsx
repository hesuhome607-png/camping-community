import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import UserAvatar from './UserAvatar.jsx'

// 작성자 아바타 + 닉네임. 누르면 공개 프로필로 간다.
function AuthorChip({ user, size = 32, meta, badge, sx }) {
  if (!user) {
    return (
      <Typography variant="body2" color="text.secondary">
        탈퇴한 캠퍼
      </Typography>
    )
  }
  const to = `/users/${encodeURIComponent(user.nickname)}`
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0, position: 'relative', zIndex: 1, ...sx }}>
      <RouterLink to={to} tabIndex={-1} aria-hidden style={{ display: 'flex' }}>
        <UserAvatar user={user} size={size} />
      </RouterLink>
      <Box sx={{ minWidth: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <Link component={RouterLink} to={to} color="text.primary" sx={{ fontWeight: 600, fontSize: size >= 40 ? '1rem' : '0.875rem' }} noWrap>
            {user.nickname}
          </Link>
          {badge && (
            <Box
              component="span"
              sx={{ px: 0.75, py: 0.125, borderRadius: 999, fontSize: '0.6875rem', fontWeight: 700, bgcolor: 'primary.light', color: 'primary.main' }}
            >
              {badge}
            </Box>
          )}
        </Box>
        {meta && (
          <Typography variant="caption" color="text.secondary" component="div" noWrap>
            {meta}
          </Typography>
        )}
      </Box>
    </Box>
  )
}

export default AuthorChip
