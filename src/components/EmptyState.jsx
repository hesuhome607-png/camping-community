import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Photo from './Photo.jsx'

// 빈 목록, 찾을 수 없는 글·회원, 404에 함께 쓰는 안내
function EmptyState({ title, description, action, photo = 'night', compact }) {
  return (
    <Box sx={{ textAlign: 'center', py: compact ? 6 : 10, px: 2, maxWidth: 420, mx: 'auto' }}>
      {!compact && <Photo name={photo} ratio="16 / 10" radius="20px" sizes="420px" widths={[420, 840]} sx={{ mb: 4 }} />}
      <Typography variant="h3" component="h2" sx={{ mb: 1 }}>
        {title}
      </Typography>
      {description && (
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          {description}
        </Typography>
      )}
      {action}
    </Box>
  )
}

export default EmptyState
