import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { formatCount } from '../utils/format.js'

// 활동 수 3칸: 글 / 댓글 / 받은 좋아요
function ActivityStats({ stats }) {
  const items = [
    { label: '글', value: stats.posts },
    { label: '댓글', value: stats.comments },
    { label: '받은 좋아요', value: stats.likes, accent: true },
  ]
  return (
    <Box component="dl" sx={{ m: 0, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 1, minWidth: { md: 300 } }}>
      {items.map((item) => (
        <Box key={item.label} sx={{ textAlign: 'center', py: 2, px: 1, borderRadius: '12px', bgcolor: 'sand.main' }}>
          <Typography component="dt" variant="caption" sx={{ color: 'sand.contrastText' }}>
            {item.label}
          </Typography>
          <Typography component="dd" sx={{ m: 0, fontSize: '1.5rem', fontWeight: 700, color: item.accent ? 'secondary.dark' : 'text.primary' }}>
            {formatCount(item.value)}
          </Typography>
        </Box>
      ))}
    </Box>
  )
}

export default ActivityStats
