import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined'
import UserAvatar from './UserAvatar.jsx'
import TagChips from './TagChips.jsx'
import ActivityStats from './ActivityStats.jsx'
import { formatDate } from '../utils/format.js'

// 공개 프로필과 마이페이지가 함께 쓰는 머리 영역. actions에 버튼을 넣는다.
function ProfileHeader({ user, stats, actions }) {
  return (
    <Box
      component="section"
      aria-label={`${user.nickname} 프로필`}
      sx={{
        p: { xs: 3, md: 4 },
        borderRadius: '20px',
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        display: 'grid',
        gap: { xs: 3, md: 4 },
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'auto minmax(0, 1fr) auto' },
        alignItems: 'center',
      }}
    >
      <UserAvatar user={user} size={96} sx={{ fontSize: 40, mx: { xs: 'auto', md: 0 } }} />
      <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
        <Typography variant="h2" component="h1">
          {user.nickname}
        </Typography>
        {user.bio && (
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            {user.bio}
          </Typography>
        )}
        <TagChips tags={user.styles} linkable sx={{ mt: 1.5, justifyContent: { xs: 'center', md: 'flex-start' } }} />
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1.5, display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
          <CalendarMonthOutlinedIcon sx={{ fontSize: 15 }} aria-hidden />
          {formatDate(user.joinedAt)} 가입
        </Typography>
        {actions && <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: { xs: 'center', md: 'flex-start' } }}>{actions}</Box>}
      </Box>
      <ActivityStats stats={stats} />
    </Box>
  )
}

export default ProfileHeader
