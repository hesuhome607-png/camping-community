import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import Photo from './Photo.jsx'
import { categoryMap } from '../data/categories.js'
import { userMap } from '../data/users.js'
import { formatCount, timeAgo } from '../utils/format.js'

// 리스트형 글 한 줄. 질문·꿀팁·자유 카테고리에 쓴다.
function PostListItem({ post, showCategory = true, dense }) {
  const author = userMap[post.authorId]
  const cover = post.images[0]

  return (
    <Box
      component="article"
      sx={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        py: dense ? 1.5 : 2.25,
        px: { xs: 0, sm: 1 },
        borderBottom: dense ? 0 : 1,
        borderColor: 'divider',
        borderRadius: dense ? '8px' : 0,
        transition: 'background-color 0.2s',
        '&:hover': { bgcolor: 'action.hover' },
        '&:focus-within': { bgcolor: 'action.hover' },
      }}
    >
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        {showCategory && (
          <Typography variant="caption" color="primary" sx={{ fontWeight: 700 }}>
            {categoryMap[post.category].label}
          </Typography>
        )}
        <Typography variant="h4" component="h3" noWrap sx={{ fontSize: dense ? '0.9375rem' : undefined }}>
          <Box
            component={RouterLink}
            to={`/posts/${post.id}`}
            sx={{
              color: 'inherit',
              textDecoration: 'none',
              '&::after': { content: '""', position: 'absolute', inset: 0 },
              '&:focus-visible': { outline: 'none' },
              '&:focus-visible::after': { outline: 2, outlineColor: 'primary.main', outlineStyle: 'solid', borderRadius: '4px' },
            }}
          >
            {post.title}
          </Box>
        </Typography>
        {!dense && (
          <Typography variant="body2" color="text.secondary" noWrap sx={{ mt: 0.25 }}>
            {post.content}
          </Typography>
        )}
        <Box sx={{ mt: 0.75, display: 'flex', alignItems: 'center', gap: 1.5, color: 'text.secondary', flexWrap: 'wrap' }}>
          <Typography variant="caption">{author?.nickname ?? '탈퇴한 캠퍼'}</Typography>
          <Typography variant="caption">{timeAgo(post.createdAt)}</Typography>
          <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }} aria-label={`조회 ${post.views}회`}>
            <VisibilityOutlinedIcon sx={{ fontSize: 15 }} aria-hidden />
            <Typography variant="caption">{formatCount(post.views)}</Typography>
          </Box>
          <Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }} aria-label={`좋아요 ${post.likes}개`}>
            <FavoriteBorderRoundedIcon sx={{ fontSize: 15 }} aria-hidden />
            <Typography variant="caption">{formatCount(post.likes)}</Typography>
          </Box>
        </Box>
      </Box>

      {cover && !dense && (
        <Photo name={cover.photo} alt={cover.alt} ratio="1 / 1" radius="12px" sizes="80px" widths={[160, 240]} sx={{ width: { xs: 64, sm: 80 }, flexShrink: 0 }} />
      )}

      <Box
        aria-label={`댓글 ${post.comments}개`}
        sx={{
          flexShrink: 0,
          minWidth: 52,
          py: 0.75,
          borderRadius: '12px',
          textAlign: 'center',
          bgcolor: post.comments ? 'primary.light' : 'action.hover',
          color: post.comments ? 'primary.main' : 'text.secondary',
        }}
      >
        <Typography sx={{ fontWeight: 700, lineHeight: 1.2 }}>{post.comments}</Typography>
        <Typography sx={{ fontSize: '0.6875rem' }}>댓글</Typography>
      </Box>
    </Box>
  )
}

export default PostListItem
