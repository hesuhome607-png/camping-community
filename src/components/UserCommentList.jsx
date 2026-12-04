import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { postMap } from '../data/posts.js'
import { timeAgo } from '../utils/format.js'

// 프로필의 댓글 탭: 댓글 내용 + 원글 제목 링크
function UserCommentList({ comments }) {
  return (
    <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', borderTop: 1, borderColor: 'divider' }}>
      {comments.map((c) => {
        const post = postMap[c.postId]
        return (
          <Box component="li" key={c.id} sx={{ py: 2.25, borderBottom: 1, borderColor: 'divider' }}>
            <Typography sx={{ whiteSpace: 'pre-line' }}>{c.content}</Typography>
            <Box sx={{ mt: 0.75, display: 'flex', gap: 1, alignItems: 'center', color: 'text.secondary', minWidth: 0 }}>
              <Typography variant="caption" sx={{ flexShrink: 0 }}>
                {timeAgo(c.createdAt)}
              </Typography>
              <Typography variant="caption" aria-hidden>
                ·
              </Typography>
              <Link component={RouterLink} to={`/posts/${post.id}`} variant="caption" color="primary" noWrap sx={{ fontWeight: 600 }}>
                {post.title}
              </Link>
            </Box>
          </Box>
        )
      })}
    </Box>
  )
}

export default UserCommentList
